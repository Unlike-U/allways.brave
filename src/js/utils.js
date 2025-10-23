export const glitchMap = {
  'A': '4', 'B': '8', 'E': '3', 'G': '6', 'I': '1', 'L': '1', 'O': '0', 'S': '5', 'T': '7', 'Z': '2',
  'a': ' @', 'b': '6', 'e': '3', 'g': '9', 'i': '!', 'l': '1', 'o': '0', 's': '5', 't': '7', 'z': '2'
};

export const applyGlitch = (text) => {
  if (Math.random() > 0.7) return text;
  const chars = text.split('');
  const glitchIndex = Math.floor(Math.random() * chars.length);
  const char = chars[glitchIndex];
  if (glitchMap[char]) {
    chars[glitchIndex] = glitchMap[char];
  }
  return chars.join('');
};

export const createElementFromHTML = (html) => {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstChild;
};
