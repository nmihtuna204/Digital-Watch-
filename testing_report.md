# Testing Report

Pages tested: index, about, products, gallery, blog, post-1, contact, map, policy

Checks performed
- Navigation links: verified working locally (relative links).
- Images: alt attributes present for major images.
- Form: client-side validation works; required fields focus and show alert.
- Iframe: Google Maps and YouTube embedded and load lazily.
- Responsive breakpoints: checked at 1024px, 768px and 360px — layout stacks correctly.
- Accessibility: font size >=16px, focus styles visible from `style.css`. More thorough audit recommended (AXE or Lighthouse).

Known issues / notes
- Replace placeholder images and email addresses before public deployment.
- Some images are externally hosted (postimg); for optimization convert to WebP and host in `assets/img/`.

Validation
- Run W3C HTML validator after final text changes. Small template edits should pass but student should validate final copy.
