/* Use the same key layout and controls in every Algebra Town mission. */
window.createTownMathKeyboard = function (onKey, onDevice) {
  const keyboard = document.createElement('div');
  keyboard.className = 'lab-math-keyboard';
  keyboard.hidden = true;
  keyboard.setAttribute('role', 'group');
  keyboard.setAttribute('aria-label', 'Maths keyboard');
  keyboard.innerHTML = `
    <div class="lab-keyboard-head">
      <strong>Maths keyboard</strong>
      <span>
        <button type="button" data-lab-device>Use device keyboard</button>
        <button type="button" data-lab-close>Done</button>
      </span>
    </div>
    <div class="lab-keyboard-grid"></div>`;
  keyboard.querySelector('[data-lab-device]').onclick = onDevice;
  keyboard.querySelector('[data-lab-close]').onclick = () => onKey('done');

  // Tapping a key keeps the current answer field focused.
  keyboard.addEventListener('pointerdown', event => {
    if (event.target.closest('button')) event.preventDefault();
  });

  const grid = keyboard.querySelector('.lab-keyboard-grid');
  function panel(name) {
    const element = document.createElement('div');
    element.className = 'lab-keyboard-panel lab-keyboard-' + name;
    grid.append(element);
    return element;
  }

  function key(parent, action, label = action, aria = label, span = 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', aria);
    if (span > 1) button.style.gridColumn = 'span ' + span;
    if (action === 'fraction') {
      button.innerHTML = '<span class="lab-key-frac" aria-hidden="true"><span>□</span><span>□</span></span>';
    } else if (action === 'power' || action === 'square') {
      button.innerHTML = '<span class="lab-key-power" aria-hidden="true">a<sup>' +
        (action === 'square' ? '2' : '□') + '</sup></span>';
    } else if (action === 'root' || action === 'nth-root') {
      const degree = action === 'nth-root' ? '<span class="lab-key-root-degree">□</span>' : '';
      button.innerHTML = `<span class="lab-key-root" aria-hidden="true">${degree}<span class="lab-key-root-sign">
        <svg viewBox="0 0 28 40" preserveAspectRatio="none"><path d="M1 22 L7 22 L13 35 L27 2"/></svg>
      </span><span class="lab-key-root-inside">□</span></span>`;
    } else if (/^[a-z]$/.test(action)) {
      button.innerHTML = '<math aria-hidden="true"><mi>' + label + '</mi></math>';
    } else {
      button.textContent = label;
    }
    button.onclick = () => onKey(action);
    parent.append(button);
  }

  const math = panel('math');
  function group(name) {
    const section = document.createElement('div');
    section.className = 'lab-keyboard-group lab-keyboard-' + name;
    math.append(section);
    return section;
  }
  for (const letters of ['wxyz', 'abcd']) {
    const letterKeys = group('letters');
    for (const letter of letters) key(letterKeys, letter);
  }

  const notation = group('notation');
  key(notation, '(');
  key(notation, ')');
  key(notation, '±', '±', 'Insert plus or minus');
  key(notation, 'fraction', 'Fraction', 'Insert fraction');
  key(notation, 'square', 'a²', 'Insert square');
  key(notation, 'power', 'aⁿ', 'Insert exponent');
  key(notation, 'root', '√', 'Insert square root');
  key(notation, 'nth-root', 'ⁿ√', 'Insert nth root');

  const numbers = panel('numbers');
  for (const digit of '789456123') key(numbers, digit);
  key(numbers, '0', '0', '0', 3);

  const operators = panel('operators');
  for (const sign of ['+', '−', '×', '÷', '=']) key(operators, sign);

  const actions = panel('actions');
  key(actions, 'left', '←', 'Move cursor left');
  key(actions, 'right', '→', 'Move cursor right');
  key(actions, 'delete', '⌫', 'Backspace', 2);
  key(actions, 'check', 'Check', 'Check answer', 2);
  key(actions, 'done', 'Done', 'Close maths keyboard', 2);

  document.body.append(keyboard);
  return keyboard;
};
