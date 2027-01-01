# image-shrinker

[![tests](../../actions/workflows/tests.yml/badge.svg)](../../actions/workflows/tests.yml)

Makes photos small enough to send by mail or chat. Choose one or more photos, pick a size and quality, and download the smaller versions.

Everything happens in your browser. **Your photos are not uploaded**, and the page is not allowed to connect to the internet at all.

## Usage

Download [`index.html`](index.html) and open it with a double click. There is nothing to install and it works offline. The page is in English or German, depending on your browser.

## Good to know

- The originals stay unchanged. New files are called `name-small.jpg`.
- The new files no longer contain hidden details (EXIF), such as the place where a photo was taken or the camera.
- New files are JPEGs. Transparent areas become white, and animations become a single picture.
- Photos are never enlarged. If a new file would not be smaller, the page says so and offers no download.
- It can open every image type that your browser can open. HEIC photos from iPhones only work in some browsers, such as Safari.

## Development

The whole page is one file without dependencies. The tests need Node.js:

```
node --test
```

## License

[MIT](LICENSE)
