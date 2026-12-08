-- Run after algebra-town-indices-generator-fix.sql in the existing Supabase project.
-- Adds practice parts without changing existing missions, students or progress.
begin;

create or replace function math_missions.indices_part_signature(p_top bigint,p_bottom bigint,p_powers jsonb)
returns text language plpgsql immutable strict set search_path='' as $$
declare a bigint; b bigint; t bigint; n bigint; d bigint; item record; powers jsonb:='[]'::jsonb;
begin
 a:=abs(p_top);b:=abs(p_bottom);
 while b<>0 loop t:=mod(a,b);a:=b;b:=t;end loop;
 p_top:=p_top/a;p_bottom:=p_bottom/a;
 if p_bottom<0 then p_top:=-p_top;p_bottom:=-p_bottom;end if;
 for item in select key,value from jsonb_each(p_powers) order by key loop
  n:=(item.value->>0)::bigint;d:=(item.value->>1)::bigint;
  if n=0 then continue;end if;
  a:=abs(n);b:=d;while b<>0 loop t:=mod(a,b);a:=b;b:=t;end loop;
  powers:=powers||jsonb_build_array(jsonb_build_array(item.key,(n/a)::text,(d/a)::text));
 end loop;
 return replace(jsonb_build_array(p_top::text,p_bottom::text,powers)::text,' ','');
end $$;
revoke execute on function math_missions.indices_part_signature(bigint,bigint,jsonb) from public,anon,authenticated;

create or replace function math_missions.generated_indices_part(p_part text,p_seed bigint,p_variant int)
returns jsonb language plpgsql immutable strict set search_path='' as $$
declare
 result jsonb; form int; forms int; state bigint:=p_seed;
 bounds int[][]:=array[[2,8],[2,6],[1,4],[1,4],[2,9],[2,7],[2,7],[2,6],[2,6],[2,5],[0,5]];
 draws int[]:='{}';i int;degree int;m int;choices int[];v text;w text;z text;letters text;
 c int;d int;pv int;pw int;sgn int;top_value bigint;bottom_value bigint;
 base text;radical text;expression text;signature text;coef_top bigint:=1;coef_bottom bigint:=1;powers jsonb;
begin
 if p_seed not between 1 and 2147483646 or p_variant not between 0 and 1000000000 then raise exception 'Invalid Indices practice settings.';end if;
 forms:=case p_part when 'indices-1' then 1 when 'indices-2' then 2 when 'indices-3' then 1 when 'indices-4' then 1 when 'indices-5' then 1 when 'indices-6' then 4 when 'indices-7' then 3 when 'indices-unit' then 8 when 'indices-general' then 8 when 'indices-multiply' then 1 when 'indices-divide' then 3 when 'indices-power-product' then 1 when 'indices-power' then 3 when 'indices-zero-mixed' then 4 else 0 end;
 if forms=0 then raise exception 'Invalid Indices practice part.';end if;
 form:=mod(p_variant,forms);
 if p_part ~ '^indices-[1-7]$' then result:=math_missions.generated_indices_question(p_part,p_seed,form);
 elsif p_part='indices-multiply' then result:=math_missions.generated_indices_question('indices-9',p_seed,0);
 elsif p_part='indices-divide' then result:=math_missions.generated_indices_question('indices-9',p_seed,1+form);
 elsif p_part='indices-power-product' then result:=math_missions.generated_indices_question('indices-9',p_seed,7);
 elsif p_part='indices-power' then result:=math_missions.generated_indices_question('indices-9',p_seed,(array[4,5,6])[form+1]);
 else
  for i in 1..11 loop
   state:=mod(state*48271,2147483647);draws:=array_append(draws,bounds[i][1]+mod(state,bounds[i][2]-bounds[i][1]+1)::int);
  end loop;
  letters:=(array['xyz','yzx','zxy','abc','bca','cab'])[draws[11]+1];v:=substr(letters,1,1);w:=substr(letters,2,1);z:=substr(letters,3,1);
  if p_part='indices-zero-mixed' then
   if form=3 then result:=math_missions.generated_indices_question('indices-9',p_seed,9);
   else
    expression:=case form when 0 then v||'^0' when 1 then '('||draws[5]||'*'||v||')^0' else '('||draws[5]||'*'||v||'*'||w||'/'||z||')^0' end;
    result:=jsonb_build_object('type','indices-9','eq',expression,'x','["1","1",[]]');
   end if;
  else
   degree:=draws[10];if p_part='indices-general' and degree=2 then degree:=3;end if;
   if p_part='indices-unit' then m:=1;
   else select array_agg(n order by n) into choices from generate_series(2,degree-1) n where gcd(n,degree)=1;m:=choices[1+mod(draws[3]-1,array_length(choices,1))];end if;
   c:=1+mod(draws[5],5);d:=1+mod(draws[6],5);pv:=1+mod(draws[1],degree-1);pw:=1+mod(draws[2],degree-1);
   top_value:=c^degree;bottom_value:=d^degree;
   base:=case when mod(form,2)=1 then top_value||'*'||v||'^'||pv||'/('||bottom_value||'*'||w||'^'||pw||')' else v end;
   sgn:=case when form in (2,3,6,7) then -1 else 1 end;
   if form<4 then expression:='('||base||')^('||case when sgn<0 then '-' else '' end||m||'/'||degree||')';
   else
    radical:='root('||case when m=1 then '('||base||')' else '(('||base||')^'||m||')' end||','||degree||')';
    expression:=case when sgn<0 then '1/' else '' end||radical;
   end if;
   if mod(form,2)=1 then
    coef_top:=c^m;coef_bottom:=d^m;
    if sgn<0 then top_value:=coef_top;coef_top:=coef_bottom;coef_bottom:=top_value;end if;
    powers:=jsonb_build_object(v,jsonb_build_array(sgn*pv*m,degree),w,jsonb_build_array(-sgn*pw*m,degree));
   else powers:=jsonb_build_object(v,jsonb_build_array(sgn*m,degree));end if;
   signature:=math_missions.indices_part_signature(coef_top,coef_bottom,powers);
   result:=jsonb_build_object('type','indices-8','eq',expression,'x',signature);
  end if;
 end if;
 return result||jsonb_build_object('generator',3,'part',p_part,'seed',p_seed,'variant',p_variant,
  'answerForm',case when result->>'type'='indices-8' and result->>'eq' !~ '(sqrt|root)' then 'radical' else 'index' end);
end $$;
revoke execute on function math_missions.generated_indices_part(text,bigint,int) from public,anon,authenticated;

create or replace function public.mm_publish_indices_parts_mission(p_class uuid,p_title text,p_coins int,p_hints boolean,
 p_questions jsonb,p_release_at timestamptz,p_mode text) returns uuid
language plpgsql security definer set search_path='' as $$
declare result uuid;item jsonb;generated jsonb;sig text;validated jsonb:='[]'::jsonb;
begin
 if not math_missions.owns(p_class) then raise exception 'Class access required.';end if;
 if p_mode is distinct from 'unguided' then raise exception 'Indices uses step-by-step working.';end if;
 if p_title is null or length(trim(p_title)) not between 1 and 100 or p_coins is null or p_coins not between 0 and 100 then raise exception 'Check the title and coins.';end if;
 if p_release_at is not null and (not isfinite(p_release_at) or p_release_at<=now()) then raise exception 'Choose a future release time or publish now.';end if;
 if jsonb_typeof(p_questions) is distinct from 'array' then raise exception 'Invalid question list.';end if;
 if jsonb_array_length(p_questions) not between 1 and 20 then raise exception 'Choose 1–20 questions.';end if;
 for item in select value from jsonb_array_elements(p_questions) loop
  if item->>'generator'='3' then
   generated:=math_missions.generated_indices_part(item->>'part',(item->>'seed')::bigint,(item->>'variant')::int);
  elsif item->>'generator'='2' then
   generated:=math_missions.generated_indices_question(item->>'type',(item->>'seed')::bigint,(item->>'variant')::int);
  else
   select signature into sig from math_missions.indices_questions where kind=item->>'type' and expression=item->>'eq';
   if not found then raise exception 'Choose a generated Indices question.';end if;
   generated:=jsonb_build_object('type',item->>'type','eq',item->>'eq','x',sig);
  end if;
  if generated is null or generated->>'eq' is distinct from item->>'eq' or generated->>'type' is distinct from item->>'type' then raise exception 'This Indices question does not match its generator. Generate it again.';end if;
  validated:=validated||jsonb_build_array(generated);
 end loop;
 insert into math_missions.missions(class_id,title,coins,hints,questions,release_at,working_mode)
 values(p_class,trim(p_title),p_coins,coalesce(p_hints,true),validated,coalesce(p_release_at,now()),'unguided') returning id into result;
 return result;
end $$;
revoke execute on function public.mm_publish_indices_parts_mission(uuid,text,int,boolean,jsonb,timestamptz,text) from public,anon;
grant execute on function public.mm_publish_indices_parts_mission(uuid,text,int,boolean,jsonb,timestamptz,text) to authenticated;

do $$ begin
 if to_regprocedure('math_missions.quest_question_before_parts(uuid,date,integer,text)') is null then
  alter function math_missions.quest_question(uuid,date,int,text) rename to quest_question_before_parts;
 end if;
end $$;
create or replace function math_missions.quest_question(p_source uuid,p_day date,p_index int,p_type text) returns jsonb
language plpgsql stable strict set search_path='' as $$
declare source jsonb;seed bigint;variant int;
begin
 select questions->p_index into source from math_missions.missions where id=p_source;
 if source->>'generator'='3' then
  if source->>'type' is distinct from p_type then raise exception 'Question type mismatch.';end if;
  seed:=1+mod((('x'||substr(md5(p_source::text||':'||p_day::text||':'||p_index::text),1,8))::bit(32)::bigint),2147483646);
  variant:=mod((source->>'variant')::int+(p_day-date '2000-01-01'),1000000000);
  return math_missions.generated_indices_part(source->>'part',seed,variant);
 end if;
 return math_missions.quest_question_before_parts(p_source,p_day,p_index,p_type);
end $$;
revoke execute on function math_missions.quest_question(uuid,date,int,text),math_missions.quest_question_before_parts(uuid,date,int,text) from public,anon,authenticated;
notify pgrst,'reload schema';
commit;
