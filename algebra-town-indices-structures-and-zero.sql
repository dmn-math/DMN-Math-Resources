-- Run AFTER algebra-town-indices-practice-parts.sql. Safe to run again.
-- Adds zero powers on individual factors; existing missions/progress stay unchanged.
begin;
create or replace function math_missions.generated_indices_expanded_part(p_part text,p_seed bigint,p_variant int)
returns jsonb language plpgsql immutable strict set search_path='' as $$
declare result jsonb;form int;state bigint:=p_seed;
 bounds int[][]:=array[[2,8],[2,6],[1,4],[1,4],[2,9],[2,7],[2,7],[2,6],[2,6],[2,5],[0,5]];
 draws int[]:='{}';i int;v text;w text;z text;letters text;expression text;powers jsonb;
 coef_top bigint:=1;coef_bottom bigint:=1;
begin
 if p_part not in ('indices-6','indices-zero-mixed') then raise exception 'Choose a zero-index practice part.';end if;
 if p_seed not between 1 and 2147483646 or p_variant not between 0 and 1000000000 then raise exception 'Invalid Indices practice settings.';end if;
 form:=mod(p_variant,8);
 if form<4 then
  result:=math_missions.generated_indices_part(p_part,p_seed,form);
 else
  for i in 1..11 loop
   state:=mod(state*48271,2147483647);draws:=array_append(draws,bounds[i][1]+mod(state,bounds[i][2]-bounds[i][1]+1)::int);
  end loop;
  letters:=(array['xyz','yzx','zxy','abc','bca','cab'])[draws[11]+1];v:=substr(letters,1,1);w:=substr(letters,2,1);z:=substr(letters,3,1);
  if form=4 then
   expression:=draws[5]||'*'||v||'^0*'||w||'/'||z||'^2';coef_top:=draws[5];powers:=jsonb_build_object(w,jsonb_build_array(1,1),z,jsonb_build_array(-2,1));
  elsif form=5 then
   expression:=draws[5]||'*'||v||'^'||draws[1]||'*'||w||'^0/('||draws[6]||'*'||z||'^'||draws[2]||')';coef_top:=draws[5];coef_bottom:=draws[6];powers:=jsonb_build_object(v,jsonb_build_array(draws[1],1),z,jsonb_build_array(-draws[2],1));
  elsif form=6 then
   expression:='('||draws[5]||'*'||v||'*'||w||'/'||z||')^0*('||draws[6]||'*'||w||'^'||draws[1]||'/('||draws[5]||'*'||z||'^'||draws[2]||'))';coef_top:=draws[6];coef_bottom:=draws[5];powers:=jsonb_build_object(w,jsonb_build_array(draws[1],1),z,jsonb_build_array(-draws[2],1));
  else
   expression:='('||draws[5]||'*'||v||'^0*'||w||'^'||draws[3]||')/('||draws[6]||'*'||w||'^'||draws[3]||')';coef_top:=draws[5];coef_bottom:=draws[6];powers:='{}'::jsonb;
  end if;
  result:=jsonb_build_object('type',case when p_part='indices-6' then 'indices-6' else 'indices-9' end,'eq',expression,'x',math_missions.indices_part_signature(coef_top,coef_bottom,powers));
 end if;
 return result||jsonb_build_object('generator',4,'part',p_part,'seed',p_seed,'variant',p_variant,'answerForm','index');
end $$;
revoke execute on function math_missions.generated_indices_expanded_part(text,bigint,int) from public,anon,authenticated;

create or replace function public.mm_publish_indices_expanded_mission(p_class uuid,p_title text,p_coins int,p_hints boolean,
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
  if item->>'generator'='4' then
   generated:=math_missions.generated_indices_expanded_part(item->>'part',(item->>'seed')::bigint,(item->>'variant')::int);
  elsif item->>'generator'='3' then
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
revoke execute on function public.mm_publish_indices_expanded_mission(uuid,text,int,boolean,jsonb,timestamptz,text) from public,anon;
grant execute on function public.mm_publish_indices_expanded_mission(uuid,text,int,boolean,jsonb,timestamptz,text) to authenticated;

do $$ begin
 if to_regprocedure('math_missions.quest_question_before_expanded(uuid,date,integer,text)') is null then
  alter function math_missions.quest_question(uuid,date,int,text) rename to quest_question_before_expanded;
 end if;
end $$;
create or replace function math_missions.quest_question(p_source uuid,p_day date,p_index int,p_type text) returns jsonb
language plpgsql stable strict set search_path='' as $$
declare source jsonb;seed bigint;variant int;
begin
 select questions->p_index into source from math_missions.missions where id=p_source;
 if source->>'generator'='4' then
  if source->>'type' is distinct from p_type then raise exception 'Question type mismatch.';end if;
  seed:=1+mod((('x'||substr(md5(p_source::text||':'||p_day::text||':'||p_index::text),1,8))::bit(32)::bigint),2147483646);
  variant:=mod((source->>'variant')::int+(p_day-date '2000-01-01'),1000000000);
  return math_missions.generated_indices_expanded_part(source->>'part',seed,variant);
 end if;
 return math_missions.quest_question_before_expanded(p_source,p_day,p_index,p_type);
end $$;
revoke execute on function math_missions.quest_question(uuid,date,int,text),math_missions.quest_question_before_expanded(uuid,date,int,text) from public,anon,authenticated;
notify pgrst,'reload schema';
commit;
