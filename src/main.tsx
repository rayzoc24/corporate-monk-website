import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import App from "./App";
import { siteName, tagline } from "./data/site";
import "./styles.css";

document.title = siteName;
document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", tagline);
document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", siteName);
document
  .querySelector<HTMLMetaElement>('meta[property="og:description"]')
  ?.setAttribute("content", tagline);
const ogSiteName = document.createElement("meta");
ogSiteName.setAttribute("property", "og:site_name");
ogSiteName.content = siteName;
document.head.append(ogSiteName);

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The application root element is missing.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
