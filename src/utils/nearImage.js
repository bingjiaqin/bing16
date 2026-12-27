// Photo sections are mounted before scrolling. Keep distant thumbnails off the network.
let observer
function load(img) {
  img.src = img.dataset.src
  delete img.dataset.src
}

export const vNearImage = {
  mounted(img, { value }) {
    img.dataset.src = value
    if (!('IntersectionObserver' in window)) return load(img)
    observer ??= new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !target.dataset.src) continue
        observer.unobserve(target)
        load(target)
      }
    }, { rootMargin: '320px 0px' })
    observer.observe(img)
  },
  unmounted(img) {
    observer?.unobserve(img)
    delete img.dataset.src
  },
}
