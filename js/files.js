
const FileManager = {
  getFiles() {
    return JSON.parse(
      localStorage.getItem("nexus_files") || "[]"
    );
  },

  saveFiles(files) {
    localStorage.setItem(
      "nexus_files",
      JSON.stringify(files)
    );
  },

  render(container) {
    container.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = "文件管理器";

    const toolbar = document.createElement("div");
    toolbar.className = "file-toolbar";

    const newFile = document.createElement("button");
    newFile.textContent = "+ 新建文件";

    const newFolder = document.createElement("button");
    newFolder.textContent = "+ 新建文件夹";

    toolbar.append(newFile, newFolder);

    const list = document.createElement("div");
    list.className = "file-list";

    container.append(heading, toolbar, list);

    const refresh = () => {
      list.replaceChildren();

      const files = this.getFiles();

      if (!files.length) {
        list.textContent = "暂无文件，试试新建一个文件。";
        return;
      }

      files.forEach((file, index) => {
        const item = document.createElement("div");
        item.className = "file-item";

        const name = document.createElement("span");
        name.textContent =
          (file.type === "folder" ? "📁 " : "📄 ") +
          file.name;

        const actions = document.createElement("div");

        if (file.type === "file") {
          const edit = document.createElement("button");
          edit.textContent = "编辑";

          edit.onclick = () => {
            const content = prompt(
              "编辑文件内容：",
              file.content || ""
            );

            if (content !== null) {
              files[index].content = content;
              this.saveFiles(files);
              refresh();
            }
          };

          actions.append(edit);
        }

        const remove = document.createElement("button");
        remove.textContent = "删除";

        remove.onclick = () => {
          if (confirm("确定删除这个项目吗？")) {
            files.splice(index, 1);
            this.saveFiles(files);
            refresh();
          }
        };

        actions.append(remove);
        item.append(name, actions);
        list.append(item);
      });
    };

    newFile.onclick = () => {
      const name = prompt("请输入文件名称：");
      if (!name || !name.trim()) return;

      const files = this.getFiles();
      files.push({
        name: name.trim(),
        type: "file",
        content: ""
      });

      this.saveFiles(files);
      refresh();
    };

    newFolder.onclick = () => {
      const name = prompt("请输入文件夹名称：");
      if (!name || !name.trim()) return;

      const files = this.getFiles();
      files.push({
        name: name.trim(),
        type: "folder"
      });

      this.saveFiles(files);
      refresh();
    };

    refresh();
  }
};
