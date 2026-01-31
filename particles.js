tsParticles.load("tsparticles", {
  background: { color: "transparent" },
  fpsLimit: 60,
  particles: {
    number: { value: 70, density: { enable: true, area: 800 } },
    color: { value: ["#22c55e", "#3b82f6", "#facc15"] },
    shape: { type: "circle" },
    opacity: { value: 0.3, random: true },
    size: { value: 3, random: true },
    move: {
      enable: true,
      speed: 0.6,
      outModes: { default: "out" }
    },
    links: {
      enable: true,
      distance: 150,
      color: "#334155",
      opacity: 0.2,
      width: 1
    }
  },
  interactivity: {
    events: { onHover: { enable: true, mode: "repulse" }, resize: true },
    modes: { repulse: { distance: 100 } }
  },
  detectRetina: true
});