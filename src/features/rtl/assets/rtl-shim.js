/*
 * Benefit's Toolkit — RTL shim.
 * Adds a toggle button into Claude Code's chat panel and (in auto mode) flips direction per message.
 * Placeholders are substituted by css-injector at install time:
 *   __BENEFIT_RTL_MODE__   -> "active" | "always" | "auto"
 *   __BENEFIT_RTL_TEXT__   -> custom text font (or empty)
 *   __BENEFIT_RTL_CODE__   -> custom code font (or empty)
 * and GLYPHS below becomes the two letters of the switch, from shared/direction-glyphs.ts.
 */
(function () {
  if (window.__benefitRtlBooted) return;
  window.__benefitRtlBooted = true;

  var MODE = "__BENEFIT_RTL_MODE__";
  var TEXT_FONT = "__BENEFIT_RTL_TEXT__";
  var CODE_FONT = "__BENEFIT_RTL_CODE__";
  var SCOPE_CLASS = "benefit-rtl-on";
  var BTN_ID = "benefit-rtl-btn";
  var WRAP_ID = "benefit-rtl-btn-wrap";
  var STORAGE_KEY = "benefit.rtl.activeOn";
  var GLYPHS = __BENEFIT_RTL_GLYPHS__;
  var SVG_NS = "http://www.w3.org/2000/svg";

  var RTL_REGEX = /[֐-׿؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/;

  function applyScope(on) {
    var root = document.body || document.documentElement;
    if (!root) return;
    root.classList.toggle(SCOPE_CLASS, !!on);
  }

  function applyFonts() {
    if (!TEXT_FONT && !CODE_FONT) return;
    var style = document.getElementById("benefit-rtl-fonts");
    if (!style) {
      style = document.createElement("style");
      style.id = "benefit-rtl-fonts";
      document.head.appendChild(style);
    }
    var rules = [];
    if (TEXT_FONT) {
      rules.push('body, [class*="userMessage_"], [class*="root_"] { font-family: "' + TEXT_FONT + '", sans-serif; }');
    }
    if (CODE_FONT) {
      rules.push('pre, code, [class*="codeBlockWrapper_"] { font-family: "' + CODE_FONT + '", monospace; }');
    }
    if (TEXT_FONT) {
      rules.push('html .' + SCOPE_CLASS + ' pre[data-benefit-text], html .' + SCOPE_CLASS + ' pre[data-benefit-text] code { font-family: "' + TEXT_FONT + '", sans-serif; }');
    }
    style.textContent = rules.join("\n");
  }

  // A code block of Hebrew text (a prompt, a message to copy) is not code: the
  // CSS sets it right to left with wrapped lines. Real code that only carries a
  // Hebrew string stays code. Same rule as src/shared/text-blocks.ts.
  var TEXT_LANGUAGES = ["", "text", "txt", "plain", "plaintext", "markdown", "md", "prompt"];
  function isHebrewTextBlock(content, language) {
    var hebrew = (content.match(/[א-ת]/g) || []).length;
    if (!hebrew) return false;
    var latin = (content.match(/[A-Za-z]/g) || []).length;
    var lang = String(language || "").trim().split(/\s+/)[0].toLowerCase();
    return hebrew / (hebrew + latin) >= (TEXT_LANGUAGES.indexOf(lang) >= 0 ? 0.3 : 0.6);
  }

  function markTextBlocks() {
    var blocks = document.querySelectorAll("pre");
    for (var i = 0; i < blocks.length; i++) {
      var pre = blocks[i];
      var text = pre.textContent || "";
      if (pre.__benefitChecked === text.length) continue; // unchanged since the last look
      pre.__benefitChecked = text.length;
      var code = pre.querySelector("code") || pre;
      var lang = /(?:^|\s)(?:language|lang)-(\S+)/.exec(String(code.className || ""));
      if (isHebrewTextBlock(text, lang ? lang[1] : "")) pre.setAttribute("data-benefit-text", "");
      else pre.removeAttribute("data-benefit-text");
    }
  }

  function detectAndMarkBubbles() {
    var nodes = document.querySelectorAll('[class*="userMessage_"], [class*="root_"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || !el.textContent) continue;
      var sample = el.textContent.slice(0, 200);
      el.setAttribute("data-benefit-dir", RTL_REGEX.test(sample) ? "rtl" : "ltr");
    }
  }

  function readActiveStored() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }
  function writeActiveStored(on) {
    try {
      localStorage.setItem(STORAGE_KEY, on ? "1" : "0");
    } catch (e) {
      /* ignore */
    }
  }

  // Built node by node, not from markup, so the chat's security policy has nothing to object to.
  function makeGlyph(glyph) {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    var parent = svg;
    if (glyph.transform) {
      parent = document.createElementNS(SVG_NS, "g");
      parent.setAttribute("transform", glyph.transform);
      svg.appendChild(parent);
    }
    for (var i = 0; i < glyph.paths.length; i++) {
      var path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("fill-rule", "evenodd");
      path.setAttribute("d", glyph.paths[i]);
      parent.appendChild(path);
    }
    return svg;
  }

  function makeSide(cls, glyph) {
    var side = document.createElement("span");
    side.className = cls;
    side.appendChild(makeGlyph(glyph));
    return side;
  }

  // A two-letter switch, B | bet: the lit letter is the current direction, a click anywhere flips it.
  function showState(btn, on) {
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.title = on
      ? "Right to left. Click for left to right · Benefit's Toolkit"
      : "Left to right. Click for right to left · Benefit's Toolkit";
  }

  function makeButton() {
    var btn = document.createElement("button");
    btn.id = BTN_ID;
    btn.type = "button";
    btn.setAttribute("aria-label", "Right to left");
    btn.appendChild(makeSide("benefit-rtl-b", GLYPHS.b));
    btn.appendChild(makeSide("benefit-rtl-bet", GLYPHS.bet));
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var nextOn = !document.body.classList.contains(SCOPE_CLASS);
      applyScope(nextOn);
      showState(btn, nextOn);
      writeActiveStored(nextOn);
    });
    showState(btn, document.body.classList.contains(SCOPE_CLASS));
    return btn;
  }

  // Insertion logic copied verbatim from claude-code-rtl (yechielby.claude-code-rtl):
  // match the FIRST chat header via [class*="header_"] and appendChild. No brittle
  // module-hash selector, no floating corner button — the only fallback is a slim
  // row above the input, and only when there is genuinely no header but messages exist.
  // Claude Code's new look (body[data-look]) sets each paragraph's direction by
  // itself and loads its own stylesheet, so ours never reaches the page there.
  // Without it the switch would be a blank square that does nothing: no switch.
  var cssSeen = false;
  function overridesLoaded() {
    if (cssSeen) return true;
    if (document.body && document.body.hasAttribute("data-look")) return false;
    var mark = getComputedStyle(document.documentElement).getPropertyValue("--benefit-rtl-css");
    cssSeen = String(mark).trim() === "1";
    return cssSeen;
  }

  function tryInsertButton() {
    var existing = document.getElementById(BTN_ID);
    if (!overridesLoaded()) {
      if (existing) (document.getElementById(WRAP_ID) || existing).remove();
      return;
    }
    var header = document.querySelector('[class*="header_"]');

    // Already placed in the header — nothing to do
    if (existing && header && header.contains(existing)) return;

    // Header appeared but button is in fallback position — migrate to header
    if (header && existing) {
      var oldWrap = document.getElementById(WRAP_ID);
      if (oldWrap) oldWrap.remove(); else existing.remove();
      header.appendChild(makeButton());
      return;
    }

    // Header exists, no button yet — place in header
    if (header && !existing) {
      header.appendChild(makeButton());
      return;
    }

    // No header, button already in fallback — keep it
    if (existing) return;

    // No header, no button — fallback: place above the input when messages are visible
    var input = document.querySelector('[class*="inputContainer_"]');
    if (!input || !input.parentNode) return;
    if (!document.querySelector('[class*="messagesContainer_"]')) return;

    var wrap = document.createElement("div");
    wrap.id = WRAP_ID;
    wrap.appendChild(makeButton());
    input.parentNode.insertBefore(wrap, input);
  }

  function boot() {
    applyFonts();
    markTextBlocks();
    if (MODE === "always") {
      applyScope(true);
    } else if (MODE === "active") {
      applyScope(readActiveStored());
      tryInsertButton();
    } else if (MODE === "auto") {
      applyScope(true);
      detectAndMarkBubbles();
    }
  }

  function startObserver() {
    // Code blocks are checked once per frame at most: a streaming reply changes the page constantly.
    var blocksPending = false;
    var observer = new MutationObserver(function () {
      if (MODE === "active") {
        tryInsertButton();
      } else if (MODE === "auto") {
        detectAndMarkBubbles();
      }
      if (!blocksPending) {
        blocksPending = true;
        requestAnimationFrame(function () {
          blocksPending = false;
          markTextBlocks();
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      boot();
      startObserver();
    });
  } else {
    boot();
    startObserver();
  }
})();
