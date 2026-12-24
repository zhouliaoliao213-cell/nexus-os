document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".app-icon").forEach(app => {

    app.addEventListener("click", () => {

      const name = app.querySelector("span")?.textContent || "应用程序";

      const oldWindow = document.querySelector(".app-window");
      if (oldWindow) oldWindow.remove();

      const win = document.createElement("div");
      win.className = "app-window";

      const title = document.createElement("div");
      title.className = "window-title";
      title.textContent = name;

      const close = document.createElement("button");
      close.textContent = "×";
      close.onclick = () => win.remove();

      const content = document.createElement("div");
      content.className = "window-content";
      content.textContent = name + " 模块已启动。";

      title.appendChild(close);
      win.append(title, content);
      document.body.appendChild(win);

    });

  });

});