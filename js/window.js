
document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".app-icon").forEach(app => {

    app.addEventListener("click", () => {

      const name =
        app.querySelector("span")?.textContent || "应用程序";

      document.querySelector(".app-window")?.remove();

      const win = document.createElement("div");
      win.className = "app-window";

      const title = document.createElement("div");
      title.className = "window-title";

      const titleText = document.createElement("span");
      titleText.textContent = name;

      const close = document.createElement("button");
      close.textContent = "×";
      close.onclick = () => win.remove();

      title.append(titleText, close);

      const content = document.createElement("div");
      content.className = "window-content";

      if (name === "文件管理") {
        if (typeof FileManager !== "undefined") {
          FileManager.render(content);
        } else {
          content.textContent = "文件管理模块加载失败。";
        }
      } else {
        content.textContent = name + " 模块正在开发中。";
      }

      win.append(title, content);
      document.body.appendChild(win);

    });

  });

});
