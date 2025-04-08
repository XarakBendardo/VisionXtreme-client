export default function buildFileTree(files) {
  const tree = {};

  files.forEach((file) => {
    const pathParts = file.webkitRelativePath.split("/");
    let currentLevel = tree;

    pathParts.forEach((part, index) => {
      if (!currentLevel[part]) {
        currentLevel[part] = {
          type: index === pathParts.length - 1 ? "file" : "dir",
          file: index === pathParts.length - 1 ? file : null,
          bboxes: index === pathParts.length - 1 ? [] : null,
          children: {},
        };
      }
      currentLevel = currentLevel[part].children;
    });
  });

  return tree;
}
