const buttons = [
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
];

const icons = {
  success: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  error: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  info: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="#0ea5e9" stroke-width="2"/><path d="M12 16V12M12 8H12.01" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round"/></svg>`,
  warning: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 20H22L12 2Z" stroke="#f59e0b" stroke-width="2" stroke-linejoin="round"/><path d="M12 8V12" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/><path d="M12 16H12.01" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/></svg>`,
};

const colors = {
  success: { bg: "bg-green-200", border: "border-green-500" },
  error: { bg: "bg-red-200", border: "border-red-500" },
  info: { bg: "bg-blue-200", border: "border-blue-500" },
  warning: { bg: "bg-yellow-200", border: "border-yellow-500" },
};

const TIME_DEAD_TOAST = 3;

const createNotification = (type, title, message) => {
  const bodyNotification = document.querySelector("#notification");
  const notification = document.createElement("div");
  const { bg, border } = colors[type];

  notification.classList.add(
    "flex",
    "gap-4",
    "items-center",
    "px-4",
    "py-2",
    "rounded-md",
    "text-black",
    "shadow-lg",
    "w-[300px]",
    "border-2",
    // "transition",
    // "translate-x-1/2",
    // "duration-300",
    // "ease-in-out",
    bg,
    border,
  );

  notification.innerHTML = icons[type];

  const conten = document.createElement("div");
  conten.classList.add("flex", "flex-col", "flex-1");

  const contenTitle = document.createElement("span");
  contenTitle.textContent = title;
  contenTitle.classList.add("font-bold", "mb-1");

  const contenDescription = document.createElement("span");
  contenDescription.textContent = message;
  contenDescription.classList.add("text-sm", "mb-2");

  const timeLineEntry = document.createElement("div");
  timeLineEntry.classList.add("w-full", "bg-gray-300", "rounded-full", "h-1");

  const timeLine = document.createElement("div");
  timeLine.classList.add("h-1", "rounded-full");
  timeLine.style.width = "100%";
  timeLine.style.transition = `width ${TIME_DEAD_TOAST}s linear`;

  const timelineColors = {
    success: "bg-green-500",
    error: "bg-red-500",
    info: "bg-blue-500",
    warning: "bg-yellow-500",
  };
  timeLine.classList.add(timelineColors[type]);

  timeLineEntry.appendChild(timeLine);

  conten.appendChild(contenTitle);
  conten.appendChild(contenDescription);
  conten.appendChild(timeLineEntry);
  notification.appendChild(conten);

  bodyNotification.appendChild(notification);
  setTimeout(() => {
    // notification.classList.remove("translate-x-1/2");
    timeLine.style.width = "0%";
  }, 10);

  setTimeout(() => {
    // notification.classList.add("animate-fade-out");
    setTimeout(() => notification.remove(), 300);
  }, TIME_DEAD_TOAST * 1000);
};

buttons.forEach(({ selector, type, title, message }) => {
  document.querySelector(selector).addEventListener("click", () => {
    createNotification(type, title, message);
  });
});
