import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://www.zebaofficial.in';
const DEFAULT_TITLE = 'ZEBA | Periods Pain Relief Heating Pad - 100% Safe Natural Heat';
const DEFAULT_DESC = 'Experience all-day menstrual cramp relief with ZEBA Periods Pain Relief Heating Pad. 100% natural air-activated soothing heat therapy, ultra-thin and discreet.';
const DEFAULT_IMAGE = `${BASE_URL}/images/zeba-1pack.webp`;

function setMetaTag(selector, attrName, value) {
  if (!value) return;
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    if (selector.startsWith('meta[name="')) {
      const name = selector.match(/name="([^"]+)"/)?.[1];
      if (name) element.setAttribute('name', name);
    } else if (selector.startsWith('meta[property="')) {
      const prop = selector.match(/property="([^"]+)"/)?.[1];
      if (prop) element.setAttribute('property', prop);
    }
    document.head.appendChild(element);
  }
  element.setAttribute(attrName, value);
}

export default function SEO({
  title,
  description,
  canonical,
  ogImage,
  ogType = 'website',
  schema,
  noindex = false
}) {
  const location = useLocation();

  useEffect(() => {
    // 1. Title
    const finalTitle = title ? `${title} | ZEBA Period Care` : DEFAULT_TITLE;
    document.title = finalTitle;

    // 2. Meta Description
    const finalDesc = description || DEFAULT_DESC;
    setMetaTag('meta[name="description"]', 'content', finalDesc);

    // 3. Robots
    const robotsVal = noindex ? 'noindex, nofollow' : 'index, follow';
    setMetaTag('meta[name="robots"]', 'content', robotsVal);

    // 4. Canonical Link
    const finalCanonical = canonical || `${BASE_URL}${location.pathname === '/' ? '' : location.pathname}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', finalCanonical);

    // 5. Open Graph Meta Tags
    const finalImage = ogImage ? (ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`) : DEFAULT_IMAGE;
    setMetaTag('meta[property="og:title"]', 'content', finalTitle);
    setMetaTag('meta[property="og:description"]', 'content', finalDesc);
    setMetaTag('meta[property="og:url"]', 'content', finalCanonical);
    setMetaTag('meta[property="og:image"]', 'content', finalImage);
    setMetaTag('meta[property="og:type"]', 'content', ogType);

    // 6. Twitter Card Meta Tags
    setMetaTag('meta[name="twitter:title"]', 'content', finalTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', finalDesc);
    setMetaTag('meta[name="twitter:url"]', 'content', finalCanonical);
    setMetaTag('meta[name="twitter:image"]', 'content', finalImage);

    // 7. Dynamic JSON-LD Structured Data
    const existingScript = document.getElementById('dynamic-page-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'dynamic-page-schema';
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const scriptToRemove = document.getElementById('dynamic-page-schema');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [title, description, canonical, ogImage, ogType, schema, noindex, location.pathname]);

  return null;
}
