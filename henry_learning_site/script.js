const tasks = [
  "完成 5 次 Geometry 预习",
  "复习 Algebra 1 二次函数与因式分解",
  "英文阅读 5 天，每天 30 分钟",
  "写 2 篇英文短文",
  "Python 编程 5 天",
  "推进一个小游戏或网站项目",
  "看 1 次科学纪录片或文章",
  "运动 4 次，每次 30 分钟"
];

const box = document.getElementById("checklistBox");
tasks.forEach((task) => {
  const item = document.createElement("div");
  item.className = "check";
  item.textContent = "□ " + task;
  item.addEventListener("click", () => {
    item.classList.toggle("done");
    item.textContent = item.classList.contains("done") ? "✓ " + task : "□ " + task;
  });
  box.appendChild(item);
});
