// Arrow buttons for photo carousels (_includes/carousel.html).
// Without this script the carousel still works by swiping or scrolling.
document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
  var track = carousel.querySelector(".carousel-track");
  var prev = carousel.querySelector(".carousel-btn--prev");
  var next = carousel.querySelector(".carousel-btn--next");
  var slides = Array.prototype.slice.call(track.children);

  // Center of the nearest slide before (direction -1) or after (+1) the
  // middle of the visible area, or null if there isn't one.
  function neighbor(direction) {
    var max = track.scrollWidth - track.clientWidth;
    if (direction < 0 && track.scrollLeft <= 2) return null;
    if (direction > 0 && track.scrollLeft >= max - 2) return null;
    var center = track.scrollLeft + track.clientWidth / 2;
    var target = null;
    slides.forEach(function (slide) {
      var mid = slide.offsetLeft - track.offsetLeft + slide.offsetWidth / 2;
      if (direction > 0 && mid > center + 2 && (target === null || mid < target)) target = mid;
      if (direction < 0 && mid < center - 2 && (target === null || mid > target)) target = mid;
    });
    return target;
  }

  // Scroll so that slide comes into the middle.
  function go(direction) {
    var target = neighbor(direction);
    if (target !== null) {
      track.scrollTo({ left: target - track.clientWidth / 2, behavior: "smooth" });
    }
  }

  function update() {
    var scrollable = track.scrollWidth - track.clientWidth > 2;
    prev.hidden = !scrollable;
    next.hidden = !scrollable;
    prev.disabled = neighbor(-1) === null;
    next.disabled = neighbor(1) === null;
  }

  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  // Photos load lazily, so widths change as they arrive.
  track.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("load", update);
  });
  update();
});
