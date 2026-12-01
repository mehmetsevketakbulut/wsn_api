/**
 * Embeddable Widget Loader for Autonomous Decision & Topology Visualizer System.
 * Usage:
 *   <div id="decision-widget"></div>
 *   <script src="https://wsn-api-ochre.vercel.app/widget.js"
 *           data-target="decision-widget"
 *           data-variant="shatranj"
 *           data-lang="en"
 *           data-height="760px"></script>
 */
(function () {
    "use strict";

    var scriptEl = document.currentScript;
    if (!scriptEl) {
        var scripts = document.getElementsByTagName("script");
        scriptEl = scripts[scripts.length - 1];
    }

    var targetId = scriptEl.getAttribute("data-target") || "decision-widget";
    var variant = scriptEl.getAttribute("data-variant") || "";
    var lang = scriptEl.getAttribute("data-lang") || "";
    var fen = scriptEl.getAttribute("data-fen") || "";
    var height = scriptEl.getAttribute("data-height") || "760px";
    var width = scriptEl.getAttribute("data-width") || "100%";

    var origin = "https://wsn-api-ochre.vercel.app";
    try {
        if (scriptEl.src) {
            var parsed = new URL(scriptEl.src, window.location.href);
            if (parsed.protocol.indexOf("http") === 0) {
                origin = parsed.origin;
            }
        }
    } catch (e) {
        // Fallback to production origin
    }

    var params = new URLSearchParams();
    params.set("embed", "1");
    if (variant) params.set("variant", variant);
    if (lang) params.set("lang", lang);
    if (fen) params.set("fen", fen);

    var iframeUrl = origin + "/index.html?" + params.toString();

    function mountWidget() {
        var container = document.getElementById(targetId);
        if (!container) {
            container = document.createElement("div");
            container.id = targetId;
            if (scriptEl && scriptEl.parentNode) {
                scriptEl.parentNode.insertBefore(container, scriptEl);
            } else {
                document.body.appendChild(container);
            }
        }

        container.innerHTML = "";

        var iframe = document.createElement("iframe");
        iframe.src = iframeUrl;
        iframe.title = "Autonomous Decision & Topology Visualizer";
        iframe.style.width = width;
        iframe.style.height = height;
        iframe.style.border = "1px solid rgba(0, 210, 255, 0.25)";
        iframe.style.borderRadius = "14px";
        iframe.style.display = "block";
        iframe.style.background = "#0a0a1a";
        iframe.setAttribute("loading", "lazy");
        iframe.setAttribute("allow", "clipboard-read; clipboard-write");

        container.appendChild(iframe);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mountWidget);
    } else {
        mountWidget();
    }
})();
