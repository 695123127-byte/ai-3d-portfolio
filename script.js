const works = {
  unicorn: {
    title: "星际独角兽",
    type: "科幻概念宣传片 / AI三维影像",
    frame: 18,
    src: "file:///K:/公司/曜动影视/2025.11.08 公司作品集/4.星际独角兽/《星际独角兽》宣传片初稿.mp4",
    description:
      "以星际幻想为核心视觉概念，构建兼具未来感、神秘感与影视氛围的科幻宣传影像。"
  },
  minimax: {
    title: "MiniMax 视觉宣传片",
    type: "AI品牌宣传片 / 动态影像",
    frame: 24,
    src: "file:///K:/公司/曜动影视/2025.11.08 公司作品集/6.MiniMax/成片最最最终版.mp4",
    description:
      "围绕 AI 科技品牌气质，使用电影化镜头语言呈现智能、未来与高效的视觉表达。"
  },
  aboard: {
    title: "Aboard 房车宣传片",
    type: "产品宣传片 / 三维品牌影像",
    frame: 58,
    src: "file:///K:/公司/曜动影视/20251112公司宣传册/10.房车/2026.01.26_Aboard房车宣传片_aco_无水印.m4v",
    description:
      "通过场景化镜头与高级产品视觉，展现房车旅行、空间体验与自由生活方式。"
  },
  aodou: {
    title: "奥豆可灵动画视觉短片",
    type: "AI动画 / 品牌视觉短片",
    frame: 36,
    src: "file:///K:/公司/曜动影视/2025.11.08 公司作品集/3.奥豆可灵动画/最终最终成片.mp4",
    description:
      "结合 AI 生成影像与动态叙事，塑造具有鲜明角色感和镜头节奏的动画视觉短片。"
  },
  swisseOil: {
    title: "Swisse 鱼油 5s 广告",
    type: "产品广告 / 电商短视频",
    frame: 2,
    src: "file:///K:/公司/曜动影视/20251112公司宣传册/14.斯维诗5s精品广告/成片1-鱼油(1).mp4",
    description:
      "以简洁高效的产品镜头突出鱼油产品特性，适合品牌传播与短视频投放场景。"
  },
  swisseLiver: {
    title: "Swisse 护肝片 5s 广告",
    type: "产品广告 / 电商短视频",
    frame: 2,
    src: "file:///K:/公司/曜动影视/20251112公司宣传册/14.斯维诗5s精品广告/成片2-护肝片(1).mp4",
    description:
      "用精炼的视觉节奏呈现护肝片产品卖点，强调健康、专业与高质感的广告表达。"
  }
};

const encodeFileUrl = (url) => encodeURI(url);
const getVideoSrc = (work) => {
  if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    return `/media/${work.id}`;
  }

  if (window.location.protocol.startsWith("http")) {
    return "";
  }

  return encodeFileUrl(work.src);
};

Object.entries(works).forEach(([id, work]) => {
  work.id = id;
});

function holdVideoFrame(video, work) {
  const src = getVideoSrc(work);
  if (!src) {
    video.closest(".work-card")?.classList.add("has-fallback");
    return;
  }

  video.src = src;
  video.muted = true;
  video.addEventListener(
    "loadedmetadata",
    () => {
      const target = Math.min(work.frame, Math.max(0, video.duration - 0.25));
      video.currentTime = Number.isFinite(target) ? target : 0;
    },
    { once: true }
  );
  video.addEventListener("seeked", () => {
    video.pause();
  });
}

document.querySelectorAll(".work-card").forEach((card) => {
  const work = works[card.dataset.work];
  const video = card.querySelector("video");

  if (work && video) {
    holdVideoFrame(video, work);
  }

  card.addEventListener("mouseenter", () => {
    card.classList.add("is-hovered");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("is-hovered");
  });

  card.addEventListener("focus", () => {
    card.classList.add("is-hovered");
  });

  card.addEventListener("blur", () => {
    card.classList.remove("is-hovered");
  });

  card.addEventListener("click", () => {
    openModal(card.dataset.work);
  });
});

const modal = document.querySelector("#workModal");
const modalVideo = modal.querySelector(".modal-video");
const modalTitle = modal.querySelector("#modalTitle");
const modalType = modal.querySelector("#modalType");
const modalDescription = modal.querySelector("#modalDescription");

function openModal(workId) {
  const work = works[workId];
  if (!work) return;

  modalTitle.textContent = work.title;
  modalType.textContent = work.type;
  modalDescription.textContent = work.description;
  const src = getVideoSrc(work);
  modalVideo.hidden = !src;
  if (src) {
    modalVideo.src = src;
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  if (src) {
    modalVideo.play().catch(() => {});
  }
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
}

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});
