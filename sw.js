/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-7b16fee0'], (function (workbox) { 'use strict';

  self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
      self.skipWaiting();
    }
  });

  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "468081c5c7730ade120d45596d8cc08a"
  }, {
    "url": "pwa-512x512.png",
    "revision": "ff6448a943e24abea2b65cbc66816726"
  }, {
    "url": "pwa-192x192.png",
    "revision": "2a278c46bc622dde7034649db79a9616"
  }, {
    "url": "manifest.webmanifest",
    "revision": "a5d6aa75649f81ee04e5a4775b0adc71"
  }, {
    "url": "index.html",
    "revision": "0976be08f65611349a8a9b3488e7a425"
  }, {
    "url": "icon.svg",
    "revision": "7f0e310bbb46bdca7a175354a0dd0e91"
  }, {
    "url": "favicon.ico",
    "revision": "f8fda11c48710ef0c60eca20bc0681ce"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "eda2d33b4aa7f041447ea711bb05e0ee"
  }, {
    "url": "src/assets/images/prod_tea_snacks_1796451861422.jpg",
    "revision": "7a9fb01f19e52fc12bf7ab9fb0e842f7"
  }, {
    "url": "src/assets/images/prod_soap_detergent_1796451862230.jpg",
    "revision": "1a41b5191f6a2c0f7762099e7f4d8d12"
  }, {
    "url": "src/assets/images/prod_rice_grains_1796451860333.jpg",
    "revision": "78e73db28b896a71c10b984d94fac9af"
  }, {
    "url": "src/assets/images/prod_onion_spices_1796451860072.jpg",
    "revision": "4b5dfd3c4a791880d863b16fd2151669"
  }, {
    "url": "src/assets/images/prod_eggs_dairy_1796451861780.jpg",
    "revision": "f9db2de83e099c11521ebf0aeb35bed5"
  }, {
    "url": "src/assets/images/prod_cooking_oil_1796451860672.jpg",
    "revision": "79491bc0c90307be2abe99c366d39ca2"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-Kcp_28h4.js",
    "revision": null
  }, {
    "url": "assets/index-Es-_Yv1M.css",
    "revision": null
  }, {
    "url": "pwa-192x192.png",
    "revision": "2a278c46bc622dde7034649db79a9616"
  }, {
    "url": "pwa-512x512.png",
    "revision": "ff6448a943e24abea2b65cbc66816726"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "468081c5c7730ade120d45596d8cc08a"
  }, {
    "url": "manifest.webmanifest",
    "revision": "a5d6aa75649f81ee04e5a4775b0adc71"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/^\/api\//]
  }));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 20,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
