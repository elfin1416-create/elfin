const tl = gsap.timeline();

// Step 1
tl.to(".bg-square", {
  scale: 1,
  duration: 0.8,
  ease: "power4.out"
})

// Step 2
.to(".logo", {
  opacity: 1,
  scale: 1,
  duration: 0.8,
  ease: "power3.out",
  from: { opacity: 0, scale: 0.6 }
}, "-=0.4")

// Step 3
.to(".logo-box", {
  scale: 1.08,
  duration: 0.6,
  ease: "expo.out"
})

// Step 4
.to({}, { duration: 0.2 })

// Step 5
.to(".logo-box", {
  scale: 0.92,
  duration: 0.3,
  ease: "power2.inOut"
})

// Step 6
.to("#splash", {
  opacity: 0,
  duration: 0.8
})

// 🔥 FINAL STEP: OPEN SECOND PAGE
.to({}, {
  duration: 0.1,
  onComplete: () => {
    window.location.href = "home.html";
  }
});