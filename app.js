const NOTIFICATION_CONFIG = {
  buttons: [
    {
      selector: "#btn-success",
      type: "success",
      title: "Thành Công!",
      message: "Thành Công",
    },
    {
      selector: "#btn-error",
      type: "error",
      title: "Lỗi!",
      message: "Có lỗi gì đó đã sảy ra",
    },
    {
      selector: "#btn-info",
      type: "info",
      title: "Thông tin!",
      message: "Hôm này là thứ 5",
    },
    {
      selector: "#btn-warning",
      type: "warning",
      title: "Cánh báo",
      message: "Deadlin vào thứ 6",
    },
  ],
  icons: {
    success: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    error: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    info: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="#0ea5e9" stroke-width="2"/><path d="M12 16V12M12 8H12.01" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round"/></svg>`,
    warning: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 20H22L12 2Z" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round"/><path d="M12 8V12" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/><path d="M12 16H12.01" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
  colors: {
    success: {
      bg: "bg-green-200",
      border: "border-green-500",
      timeline: "bg-green-500",
    },
    error: {
      bg: "bg-red-200",
      border: "border-red-500",
      timeline: "bg-red-500",
    },
    info: {
      bg: "bg-blue-200",
      border: "border-blue-500",
      timeline: "bg-blue-500",
    },
    warning: {
      bg: "bg-yellow-200",
      border: "border-yellow-500",
      timeline: "bg-yellow-500",
    },
  },
  duration: 10,
};

const createNotification = (type, title, message) => {
  const { icons, colors, duration } = NOTIFICATION_CONFIG;
  const { bg, border, timeline } = colors[type];
  const container = document.querySelector("#notification");

  const notification = document.createElement("div");
  notification.id = "notification-item";
  notification.className = `flex gap-4 items-center px-4 py-2 rounded-md text-black shadow-lg w-[300px] border-2 transition translate-x-[100%] opacity-0 duration-300 ease-in-out ${bg} ${border}`;
  notification.innerHTML = icons[type];

  const content = document.createElement("div");
  content.className = "flex flex-col flex-1";

  const title_el = document.createElement("span");
  title_el.textContent = title;
  title_el.className = "font-bold mb-1";

  const message_el = document.createElement("span");
  message_el.textContent = message;
  message_el.className = "text-sm mb-2";

  const progressBar = document.createElement("div");
  progressBar.className = `w-full bg-gray-300 rounded-full h-1`;

  const progress = document.createElement("div");
  progress.className = `h-1 rounded-full ${timeline}`;
  progress.style.width = "100%";
  progress.style.transition = `width ${duration}s linear`;

  progressBar.appendChild(progress);
  content.append(title_el, message_el, progressBar);
  notification.appendChild(content);
  container.appendChild(notification);

  requestAnimationFrame(() => {
    notification.classList.remove("translate-x-[100%]", "opacity-0");
    progress.style.width = "0%";
  });

  setTimeout(() => {
    notification.classList.add("translate-x-[100%]", "opacity-0");
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, duration * 1000);
};

NOTIFICATION_CONFIG.buttons.forEach(({ selector, type, title, message }) => {
  document.querySelector(selector)?.addEventListener("click", () => {
    createNotification(type, title, message);
  });
});
