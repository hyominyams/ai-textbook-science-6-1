/*!
 * AI 교과서 2-Tone SVG 아이콘 팩 (20종)
 *
 * 사용법
 *   <script src="assets/icons.js"></script>
 *   <svg class="ico" aria-hidden="true"><use href="#ico-flask"></use></svg>
 *
 * 색상
 *   선   : 부모의 color (currentColor)
 *   채움 : --ico-fill (기본값 #e4dcff)
 *
 * 외부 파일을 fetch 하지 않으므로 file:// 에서도 그대로 동작한다.
 */
(function () {
  'use strict';

  var SPRITE_ID = 'textbook-icon-sprite';
  var STYLE_ID = 'textbook-icon-style';

  // 각 아이콘: fill = 듀오톤 면(선 없음), line = 1.75 선, dot = 선 색으로 채운 작은 점·면
  var ICONS = {
    'ico-flask': {
      fill: '<path d="M6.84 14c1.72-1 3.44-1 5.16 0s3.44 1 5.16 0l2.34 4a2 2 0 0 1-1.75 3H6.25a2 2 0 0 1-1.75-3Z"/>',
      line: '<path d="M8.75 3h6.5M10 3v5.6L4.5 18a2 2 0 0 0 1.75 3h11.5a2 2 0 0 0 1.75-3L14 8.6V3"/>' +
            '<path d="M6.84 14c1.72-1 3.44-1 5.16 0s3.44 1 5.16 0"/>',
      dot: '<circle cx="9.7" cy="17.6" r="1"/><circle cx="13.9" cy="17.9" r=".75"/>'
    },
    'ico-motion': {
      fill: '<circle cx="11" cy="7.25" r="4.25"/>',
      line: '<circle cx="11" cy="7.25" r="4.25"/>' +
            '<path stroke-dasharray=".01 3.3" d="M3 20.5c.4-4.4 1.6-8 3.9-10.6"/>' +
            '<path d="M15.1 8.9c2.6 2 4 5.5 4.4 11.1M16.25 17.25 19.5 20.25l2.5-3.6"/>'
    },
    'ico-leaf': {
      fill: '<path d="M20.5 3.5c.4 8-1.9 15-9 15C7.6 18.5 5 15.9 5 12.4 5 6.2 11.5 3.5 20.5 3.5Z"/>',
      line: '<path d="M20.5 3.5c.4 8-1.9 15-9 15C7.6 18.5 5 15.9 5 12.4 5 6.2 11.5 3.5 20.5 3.5Z"/>' +
            '<path d="M3.25 20.75C6.5 16 11 11 16.75 7.25"/>' +
            '<path d="M9 14.1v-3.7M9 14.1l4.25.15M12.7 10.4V7.5M12.7 10.4l3.5.15"/>'
    },
    'ico-globe': {
      fill: '<circle cx="12" cy="12" r="6.75"/>',
      line: '<circle cx="12" cy="12" r="6.75"/>' +
            '<path d="m14.7 5.81 1.15-2.64M9.3 18.19l-1.15 2.64"/>' +
            '<path d="M18.7 12.2A9.8 3.2 23.5 0 1 21 15.9 9.8 3.2 23.5 0 1 3 8.1a9.8 3.2 23.5 0 1 4.3-.9"/>',
      dot: '<path d="M8.3 6.4c1.5-1.05 3.3-1.45 5-1.05.3 1-.3 1.7-1.2 1.9-.9.25-.7 1.1-1.3 1.7-.7.7-1.9.2-2.6-.6-.45-.6-.4-1.4.1-1.95Z"/>' +
           '<path d="M15.2 8.6c.9-.5 1.9-.5 2.6.1.5 1 .8 2 .8 3.1-1.2.7-2.4.3-3-.7-.5-.8-.9-1.9-.4-2.5Z"/>'
    },
    'ico-highlighter': {
      fill: '<path transform="rotate(45 12 12)" d="M8.8 3a1 1 0 0 1 1-1h4.4a1 1 0 0 1 1 1v7.5H8.8Z"/>' +
            '<rect x="3" y="18.25" width="18" height="3.5" rx="1.2"/>',
      line: '<g transform="rotate(45 12 12)"><path d="M8.8 3a1 1 0 0 1 1-1h4.4a1 1 0 0 1 1 1v7.5l-1.4 2.7h-3.6l-1.4-2.7Z"/>' +
            '<path d="M8.8 10.5h6.4M10.2 13.2v5.3l3.6-2v-3.3"/></g>' +
            '<path d="M3.5 21h17"/>'
    },
    'ico-book': {
      fill: '<path d="M12 6.6c2.2-1.7 5.2-2.4 8.5-2.3a.8.8 0 0 1 .75.8v12.5a.8.8 0 0 1-.8.8c-3.25 0-6.25.6-8.45 2.2Z"/>',
      line: '<path d="M12 6.6C9.8 4.9 6.8 4.2 3.5 4.3a.8.8 0 0 0-.75.8v12.5a.8.8 0 0 0 .8.8c3.25 0 6.25.6 8.45 2.2 2.2-1.6 5.2-2.2 8.45-2.2a.8.8 0 0 0 .8-.8V5.1a.8.8 0 0 0-.75-.8c-3.3-.1-6.3.6-8.5 2.3ZM12 6.6v14"/>' +
            '<path d="M6 8.6c1.1.1 2.1.3 3 .65M6 12.3c1.1.1 2.1.3 3 .65M18 8.6c-1.1.1-2.1.3-3 .65M18 12.3c-1.1.1-2.1.3-3 .65"/>'
    },
    'ico-search': {
      fill: '<circle cx="10.5" cy="10.5" r="7.25"/>',
      line: '<circle cx="10.5" cy="10.5" r="7.25"/><path d="M15.75 15.75 21 21"/><path d="M6.9 10.5a3.6 3.6 0 0 1 3.6-3.6"/>'
    },
    'ico-bulb': {
      fill: '<path d="M9.4 17v-.6c0-.9-.5-1.6-1.1-2.2a5.25 5.25 0 1 1 7.4 0c-.6.6-1.1 1.3-1.1 2.2v.6Z"/>',
      line: '<path d="M9.4 17v-.6c0-.9-.5-1.6-1.1-2.2a5.25 5.25 0 1 1 7.4 0c-.6.6-1.1 1.3-1.1 2.2v.6Z"/>' +
            '<path d="m10.3 10.7 1.7 1.5 1.7-1.5M12 12.2V17M9.9 19.3h4.2M11.25 21.6h1.5"/>' +
            '<path d="M12 1.75v.75M5.6 4.1l.55.55M18.4 4.1l-.55.55M3 10.5h.75M20.25 10.5H21"/>'
    },
    'ico-shield-alert': {
      fill: '<path d="M12 2.9c2 1.7 4.6 2.6 7 2.7a.9.9 0 0 1 .9.9v5c0 4.6-2.9 7.9-7.9 9.7-5-1.8-7.9-5.1-7.9-9.7v-5a.9.9 0 0 1 .9-.9c2.4-.1 5-1 7-2.7Z"/>',
      line: '<path d="M12 2.9c2 1.7 4.6 2.6 7 2.7a.9.9 0 0 1 .9.9v5c0 4.6-2.9 7.9-7.9 9.7-5-1.8-7.9-5.1-7.9-9.7v-5a.9.9 0 0 1 .9-.9c2.4-.1 5-1 7-2.7Z"/><path d="M12 8.25v4.25"/>',
      dot: '<circle cx="12" cy="15.85" r="1.05"/>'
    },
    'ico-play-film': {
      fill: '<rect x="2.75" y="4.25" width="18.5" height="15.5" rx="3.25"/>',
      line: '<rect x="2.75" y="4.25" width="18.5" height="15.5" rx="3.25"/>' +
            '<path d="M6.25 8.25h.01M6.25 12h.01M6.25 15.75h.01M17.75 8.25h.01M17.75 12h.01M17.75 15.75h.01"/>' +
            '<path fill="currentColor" d="M10.25 9.25v5.5L14.75 12Z"/>'
    },
    'ico-expand': {
      fill: '<rect x="6.75" y="6.75" width="10.5" height="10.5" rx="2.5"/>',
      line: '<path d="M14.75 3.25h6v6M9.25 3.25h-6v6M14.75 20.75h6v-6M9.25 20.75h-6v-6"/>' +
            '<path d="m20.75 3.25-6 6M3.25 3.25l6 6M20.75 20.75l-6-6M3.25 20.75l6-6"/>'
    },
    'ico-pin': {
      fill: '<path transform="rotate(30 12 12)" d="M9.5 3v6.2l-2.7 3.4a.8.8 0 0 0 .6 1.3h9.2a.8.8 0 0 0 .6-1.3l-2.7-3.4V3Z"/>',
      line: '<g transform="rotate(30 12 12)"><path d="M8.25 3h7.5M9.5 3v6.2l-2.7 3.4a.8.8 0 0 0 .6 1.3h9.2a.8.8 0 0 0 .6-1.3l-2.7-3.4V3M12 13.9v7.35"/></g>'
    },
    'ico-check-circle': {
      fill: '<circle cx="12" cy="12" r="9"/>',
      line: '<circle cx="12" cy="12" r="9"/><path d="m7.9 12.4 2.8 2.8 5.5-6.1"/>'
    },
    'ico-sparkle': {
      fill: '<path d="M10.5 5c1.1 4.7 3.3 6.9 8 8-4.7 1.1-6.9 3.3-8 8-1.1-4.7-3.3-6.9-8-8 4.7-1.1 6.9-3.3 8-8Z"/>',
      line: '<path d="M10.5 5c1.1 4.7 3.3 6.9 8 8-4.7 1.1-6.9 3.3-8 8-1.1-4.7-3.3-6.9-8-8 4.7-1.1 6.9-3.3 8-8Z"/><path d="M18.75 2.75v4.5M16.5 5H21"/>'
    },
    'ico-droplet': {
      fill: '<path transform="translate(1.2 -1.2) rotate(45 12 12)" d="M10 10.5h4V14l-2 2.4L10 14Z"/>' +
            '<path d="M6 13.6c1.9 2.2 3 3.7 3 5.1a3 3 0 0 1-6 0c0-1.4 1.1-2.9 3-5.1Z"/>',
      line: '<g transform="translate(1.2 -1.2) rotate(45 12 12)"><rect x="9.8" y="1.8" width="4.4" height="5.4" rx="2.2"/><path d="M8.25 7.2h7.5M10 7.2V14l2 2.4 2-2.4V7.2"/></g>' +
            '<path d="M6 13.6c1.9 2.2 3 3.7 3 5.1a3 3 0 0 1-6 0c0-1.4 1.1-2.9 3-5.1Z"/>'
    },
    'ico-litmus': {
      fill: '<path d="M5 14h14v4.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5Z"/>',
      line: '<path d="M3.25 8.25H4a1 1 0 0 1 1 1v9.25A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V9.25a1 1 0 0 1 1-1h.75"/>' +
            '<path d="M5 14h4.7M13.3 14H19"/>' +
            '<path d="m12.3 2.5 3.5.75-3.3 14.75-3.5-.75Z"/>',
      dot: '<path fill-opacity=".55" d="m10.2 12 3.5.75-1.2 5.25-3.5-.75Z"/>'
    },
    'ico-question': {
      fill: '<path d="M12 3c5 0 9 3.8 9 8.4s-4 8.4-9 8.4c-1.2 0-2.3-.2-3.3-.6l-4.1 1.7.9-3.9C3.9 15.5 3 13.5 3 11.4 3 6.8 7 3 12 3Z"/>',
      line: '<path d="M12 3c5 0 9 3.8 9 8.4s-4 8.4-9 8.4c-1.2 0-2.3-.2-3.3-.6l-4.1 1.7.9-3.9C3.9 15.5 3 13.5 3 11.4 3 6.8 7 3 12 3Z"/>' +
            '<path d="M9.55 9.2a2.45 2.45 0 1 1 3.75 2.1c-.8.5-1.3.9-1.3 1.7"/>',
      dot: '<circle cx="12" cy="15.85" r="1"/>'
    },
    'ico-arrow-next': {
      fill: '<circle cx="12" cy="12" r="9"/>',
      line: '<circle cx="12" cy="12" r="9"/><path d="M7.75 12h8.25M12.5 8.5 16 12l-3.5 3.5"/>'
    },
    'ico-target': {
      fill: '<circle cx="11" cy="13" r="8"/>',
      line: '<path d="M18.25 9.62a8 8 0 1 1-3.87-3.87"/><path d="M14.6 11.3a4 4 0 1 1-1.9-1.9"/>' +
            '<path d="m11 13 6-6M17 7V4.5l2.25-2.25.5 2 2 .5L19.5 7Z"/>'
    },
    'ico-refresh': {
      fill: '<circle cx="12" cy="12" r="5"/>',
      line: '<path d="M4.06 11a8 8 0 0 1 15.27-2.2M19.94 13a8 8 0 0 1-15.27 2.2"/>' +
            '<path d="M19.9 4.2v4.6h-4.6M4.1 19.8v-4.6h4.6"/>'
    }
  };

  function symbol(id) {
    var i = ICONS[id];
    return '<symbol id="' + id + '" viewBox="0 0 24 24">' +
      '<g fill="var(--ico-fill, #e4dcff)" stroke="none">' + i.fill + '</g>' +
      (i.dot ? '<g fill="currentColor" stroke="none">' + i.dot + '</g>' : '') +
      '<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + i.line + '</g>' +
      '</symbol>';
  }

  // <head> 맨 앞에 넣어 페이지 CSS가 언제나 기본값을 덮어쓸 수 있게 한다.
  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = '.ico{width:1em;height:1em;vertical-align:-0.15em;display:inline-block;flex-shrink:0}';
    var head = document.head || document.documentElement;
    head.insertBefore(style, head.firstChild);
  }

  function injectSprite() {
    if (document.getElementById(SPRITE_ID)) return;
    var box = document.createElement('div');
    box.innerHTML = '<svg id="' + SPRITE_ID + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" ' +
      'style="position:absolute;width:0;height:0;overflow:hidden">' + Object.keys(ICONS).map(symbol).join('') + '</svg>';
    document.body.insertBefore(box.firstChild, document.body.firstChild);
  }

  injectStyle();
  if (document.body) injectSprite();
  else document.addEventListener('DOMContentLoaded', injectSprite);
})();
