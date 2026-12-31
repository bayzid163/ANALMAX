(function () {
  const script = document.currentScript;
  const game = new URL(script.src).searchParams.get("game") || "demo";

  const baseURL = new URL("./", script.src);
  const playerURL = new URL("player.html", baseURL);
  playerURL.searchParams.set("game", game);

  const iframe = document.createElement("iframe");
  iframe.src = playerURL.href;
  iframe.title = "ANALMAX Game";
  iframe.allow = "fullscreen";
  iframe.allowFullscreen = true;
  iframe.style.width = "100%";
  iframe.style.height = "600px";
  iframe.style.border = "0";
  iframe.style.borderRadius = "12px";
  iframe.style.background = "#090d18";

  script.parentNode.insertBefore(iframe, script.nextSibling);
})();
