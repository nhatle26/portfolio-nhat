(function () {
  "use strict";

  const idCardBtn = document.getElementById("idCardBtn");
  const idcTilt = document.getElementById("idcTilt");
  const idcSwing = document.getElementById("idcSwing");
  if (!idCardBtn || !idcTilt || !idcSwing) return;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let velX = 0;
  let velY = 0;
  let maxDist = 0;
  let rafId = null;

  const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

  const renderSwing = () => {
    const rot = clamp(-curX * 0.11 - velX * 0.18, -20, 20);
    idcSwing.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
  };

  const stepLoop = () => {
    if (isDragging) {
      const prevX = curX;
      const prevY = curY;
      curX += (targetX - curX) * 0.38;
      curY += (targetY - curY) * 0.38;
      velX = curX - prevX;
      velY = curY - prevY;
      renderSwing();
      rafId = requestAnimationFrame(stepLoop);
      return;
    }

    const stiffness = 0.085;
    const damping = 0.86;
    velX = (velX + -curX * stiffness) * damping;
    velY = (velY + -curY * stiffness) * damping;
    curX += velX;
    curY += velY;
    renderSwing();

    if (
      Math.abs(curX) > 0.15 ||
      Math.abs(curY) > 0.15 ||
      Math.abs(velX) > 0.08 ||
      Math.abs(velY) > 0.08
    ) {
      rafId = requestAnimationFrame(stepLoop);
    } else {
      curX = 0;
      curY = 0;
      velX = 0;
      velY = 0;
      renderSwing();
      rafId = null;
    }
  };

  const ensureLoop = () => {
    if (!rafId) {
      rafId = requestAnimationFrame(stepLoop);
    }
  };

  idCardBtn.addEventListener("pointerdown", (e) => {
    isDragging = true;
    maxDist = 0;
    startX = e.clientX - curX;
    startY = e.clientY - curY;
    targetX = curX;
    targetY = curY;
    idCardBtn.classList.add("is-dragging");
    idCardBtn.setPointerCapture(e.pointerId);
    ensureLoop();
  });

  idCardBtn.addEventListener("pointermove", (e) => {
    if (isDragging) {
      targetX = clamp(e.clientX - startX, -135, 135);
      targetY = clamp(e.clientY - startY, -50, 100);
      maxDist = Math.max(maxDist, Math.hypot(targetX - curX, targetY - curY));
      return;
    }

    const rect = idCardBtn.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    idcTilt.style.setProperty("--rx", `${(-ny * 12).toFixed(2)}deg`);
    idcTilt.style.setProperty("--ry", `${(nx * 14).toFixed(2)}deg`);
    idcTilt.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
    idcTilt.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    idCardBtn.classList.remove("is-dragging");
    if (e.pointerId !== undefined && idCardBtn.hasPointerCapture(e.pointerId)) {
      idCardBtn.releasePointerCapture(e.pointerId);
    }
    if (maxDist < 6) {
      const flipped = idCardBtn.classList.toggle("is-flipped");
      idCardBtn.setAttribute("aria-pressed", String(flipped));
    }
    ensureLoop();
  };

  idCardBtn.addEventListener("pointerup", endDrag);
  idCardBtn.addEventListener("pointercancel", endDrag);

  idCardBtn.addEventListener("mouseleave", () => {
    idcTilt.style.setProperty("--rx", "0deg");
    idcTilt.style.setProperty("--ry", "0deg");
    idcTilt.style.setProperty("--gx", "50%");
    idcTilt.style.setProperty("--gy", "30%");
  });
})();
