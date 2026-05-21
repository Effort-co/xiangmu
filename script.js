const projects = [
  {
    title: "Nova CRM 数据工作台",
    category: "saas",
    tags: ["SaaS", "Dashboard", "B2B"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    summary: "为销售团队重构客户跟进、线索评分和业绩复盘路径。",
    detail:
      "项目聚焦高频销售动作，将散落的客户动态、商机状态和任务提醒聚合到一个可扫描的工作台中。通过信息分层、状态色规范和批量操作设计，显著降低团队日常管理成本。",
    stats: [
      ["42%", "关键任务耗时下降"],
      ["3.2x", "线索处理效率提升"],
      ["18", "核心组件沉淀"],
    ],
  },
  {
    title: "Melo 健康管理 App",
    category: "mobile",
    tags: ["Mobile", "Health", "UX"],
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    summary: "面向年轻用户的饮食、运动和情绪追踪移动体验。",
    detail:
      "围绕每日记录、趋势复盘和习惯激励三个核心场景，建立轻量化输入机制与柔和的视觉反馈。界面用更短路径完成记录，同时保留足够的情绪价值。",
    stats: [
      ["31%", "7 日留存提升"],
      ["56%", "记录完成率提升"],
      ["9", "关键用户旅程"],
    ],
  },
  {
    title: "Atlas Design System",
    category: "system",
    tags: ["Design System", "Tokens", "Web"],
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
    summary: "为多产品线搭建设计变量、组件库和使用规范。",
    detail:
      "从颜色、字体、间距和动效变量开始，逐步统一基础组件、复合组件和页面模板。设计规范与研发组件联动，支持多业务团队在一致性和效率之间取得平衡。",
    stats: [
      ["128", "组件与变体"],
      ["64%", "页面搭建提速"],
      ["5", "业务线接入"],
    ],
  },
  {
    title: "Kite Travel 预订体验",
    category: "mobile",
    tags: ["Mobile", "Travel", "Booking"],
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
    summary: "优化机酒组合搜索、比价与下单转化链路。",
    detail:
      "重新梳理搜索结果信息密度，强化价格、时间和权益对比，并为复杂筛选提供更清楚的反馈。移动端布局兼顾快速浏览和深度比较。",
    stats: [
      ["22%", "下单转化提升"],
      ["37%", "筛选使用率提升"],
      ["4.8", "体验满意度"],
    ],
  },
  {
    title: "Muse 艺术展品牌官网",
    category: "brand",
    tags: ["Brand", "Website", "Editorial"],
    image:
      "https://images.unsplash.com/photo-1545989253-02cc26577f88?auto=format&fit=crop&w=1200&q=80",
    summary: "为线下艺术展打造兼具视觉张力和购票效率的官网。",
    detail:
      "网站以展览主视觉为核心，在首屏建立强识别度，同时让展期、票价、地点和作品预览保持明确。编辑式排版提升展览气质，购票路径保持克制直接。",
    stats: [
      ["68%", "移动端访问占比"],
      ["2.4x", "分享点击提升"],
      ["14", "视觉模块"],
    ],
  },
  {
    title: "Harbor FinTech 风控平台",
    category: "saas",
    tags: ["SaaS", "FinTech", "Risk"],
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    summary: "为金融风控团队设计告警、审查和处置工作流。",
    detail:
      "在高风险业务场景中，重点处理信息可信度、操作确认和审计追溯。通过风险等级、证据链卡片和协作批注，让审查人员更快判断并减少误操作。",
    stats: [
      ["48%", "告警分流提速"],
      ["27%", "误判率下降"],
      ["11", "复杂状态覆盖"],
    ],
  },
];

const workGrid = document.querySelector("[data-work-grid]");
const filters = document.querySelectorAll("[data-filter]");
const dialog = document.querySelector("[data-dialog]");
const dialogBody = document.querySelector("[data-dialog-body]");
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");

function renderProjects(category = "all") {
  const visibleProjects =
    category === "all" ? projects : projects.filter((project) => project.category === category);

  workGrid.innerHTML = visibleProjects
    .map(
      (project, index) => `
        <article class="work-card" tabindex="0" role="button" data-project="${projects.indexOf(project)}">
          <img src="${project.image}" alt="${project.title} 项目封面" loading="${index > 2 ? "lazy" : "eager"}" />
          <div class="work-card-body">
            <div class="work-meta">
              ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
            <h3>${project.title}</h3>
            <p>${project.summary}</p>
          </div>
        </article>
      `,
    )
    .join("");
}

function openProject(project) {
  dialogBody.innerHTML = `
    <img class="dialog-hero" src="${project.image}" alt="${project.title} 项目详情图" />
    <div class="dialog-content">
      <div class="work-meta">
        ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
      <h2>${project.title}</h2>
      <p>${project.detail}</p>
      <div class="dialog-stats">
        ${project.stats
          .map(
            ([value, label]) => `
              <article>
                <strong>${value}</strong>
                <span>${label}</span>
              </article>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
  dialog.showModal();
}

renderProjects();

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(button.dataset.filter);
  });
});

workGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-project]");
  if (!card) return;
  openProject(projects[Number(card.dataset.project)]);
});

workGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-project]");
  if (!card) return;
  event.preventDefault();
  openProject(projects[Number(card.dataset.project)]);
});

document.querySelector("[data-close]").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

menuToggle.addEventListener("click", () => {
  const open = header.classList.toggle("open");
  menuToggle.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => header.classList.remove("open"));
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = "已收到需求信息，稍后会通过邮箱与你确认项目细节。";
  document.body.appendChild(toast);
  event.currentTarget.reset();
  setTimeout(() => toast.remove(), 3200);
});
