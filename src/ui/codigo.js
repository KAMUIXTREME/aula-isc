import { esc } from '../lib/util.js';

const PALABRAS = {
  javascript: 'const|let|var|function|return|if|else|for|while|class|new|this|import|export|from|of|in|break|continue|switch|case|default|try|catch|throw|async|await|true|false|null|undefined|extends|super',
  sql: 'select|from|where|insert|into|values|update|set|delete|create|table|primary|key|references|and|or|not|order|by|group|join|left|on|as|integer|text|real|null|count|avg|distinct|limit|inner',
  python: 'def|return|if|elif|else|for|while|in|class|import|from|True|False|None|and|or|not|with|as|try|except|lambda',
  c: 'int|float|double|char|void|return|if|else|for|while|struct|const|include|printf',
  java: 'public|private|class|static|void|int|double|return|if|else|for|while|new|extends|this|null|true|false',
};

export function resaltar(codigo, lenguaje = 'javascript') {
  const claves = PALABRAS[lenguaje] || PALABRAS.javascript;
  const re = new RegExp(`(\\/\\/[^\n]*|#(?!! )[^\\n]*|--[^\\n]*|"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\\b(?:${claves})\\b|\\b\\d+(?:\\.\\d+)?\\b)`, 'g');
  let html = '';
  let i = 0;
  const texto = String(codigo);
  for (const match of texto.matchAll(re)) {
    const frag = match[0];
    html += esc(texto.slice(i, match.index));
    let clase = 'tok-num';
    if (frag.startsWith('//') || frag.startsWith('#') || frag.startsWith('--')) clase = 'com';
    else if (frag.startsWith('"') || frag.startsWith("'")) clase = 'str';
    else if (!/^\d/.test(frag)) clase = 'kw';
    html += `<span class="${clase}">${esc(frag)}</span>`;
    i = match.index + frag.length;
  }
  html += esc(texto.slice(i));
  return html;
}
