const canvas = document.getElementById("bgCanvas");
const context = canvas.getContext("2d");

// Full screen canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Total frames
const frameCount = 300; // change to actual number of frames

// Function to get the correct image path
const currentFrame = index => `frames/frame (${index}).jpg`;

// Preload images
const images = [];
for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = currentFrame(i);
  images.push(img);
}

// Draw first frame
images[0].onload = () => {
  context.drawImage(images[0], 0, 0, canvas.width, canvas.height);
};

// Scroll listener
let current = 0;
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScroll;

  const frameIndex = Math.min(frameCount - 1, Math.floor(scrollFraction * frameCount));

  if (frameIndex !== current) {
    current = frameIndex;
    requestAnimationFrame(() => {
      context.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);
    });
  }

  // Optional: fade panels
  const panels = document.querySelectorAll(".panel");
  panels.forEach((panel, index) => {
    const panelStart = index * window.innerHeight;
    const panelEnd = (index + 1) * window.innerHeight;
    panel.style.opacity = (scrollTop >= panelStart && scrollTop < panelEnd) ? 1 : 0.3;
  });
});

// Resize canvas dynamically
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  context.drawImage(images[current], 0, 0, canvas.width, canvas.height);
});
