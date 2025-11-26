const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

// آدرس سایتی که می‌خوای بدون فیلتر نمایش داده شود
const target = "https://youtube.com";

app.use("/", createProxyMiddleware({
  target,
  changeOrigin: true,
  followRedirects: true,
  secure: false
}));

app.listen(3000, () => {
  console.log("Proxy running on port 3000");
});
