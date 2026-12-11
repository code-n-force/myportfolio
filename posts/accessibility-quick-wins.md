Accessibility often gets treated as a big project for "later." But most of the problems I find in audits come from a handful of small, fixable habits. Here are the ones that give the most value for the least effort.

## 1. Use the right element

A `<div>` with a click handler isn't a button. It can't be focused with the keyboard, and screen readers don't announce it as interactive.

```html
<!-- Don't -->
<div class="btn" onclick="save()">Save</div>

<!-- Do -->
<button type="button" onclick="save()">Save</button>
```

Native elements give you focus, keyboard support and the correct role for free.

## 2. Never remove the focus outline without replacing it

`outline: none` makes the site unusable for keyboard users. If you don't like the default ring, style it instead:

```css
:focus-visible {
  outline: 2px dashed var(--green);
  outline-offset: 3px;
}
```

## 3. Write useful alt text

Describe what the image *means* in context, not what it looks like pixel by pixel. Decorative images get an empty `alt=""` so screen readers skip them.

## 4. Check your contrast

Light grey text on a white background might look elegant, but many people can't read it. Aim for a contrast ratio of at least **4.5:1** for body text. Browser dev tools will tell you the ratio when you inspect a colour.

## 5. Label every form field

Placeholders disappear when you start typing and aren't reliably announced. Every input needs a real `<label>`.

## 6. Respect reduced motion

Some people get dizzy from animation. One media query fixes it:

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## Try it yourself

Unplug your mouse and use your site with just the Tab and Enter keys for five minutes. You'll find most of the issues above on your own.
