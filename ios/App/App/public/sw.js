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
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "afd2d08d313a658586eb20cde378729f"
  }, {
    "url": "pwa-512x512.png",
    "revision": "5800944f97ff884a5c4fe60a2bdf50cf"
  }, {
    "url": "pwa-192x192.png",
    "revision": "7be2ace32e77cc64732351e8a1d4f720"
  }, {
    "url": "index.html",
    "revision": "911ad4071154ec4fd066d40fe57c8f88"
  }, {
    "url": "icon.svg",
    "revision": "44ab78f7df9dbb198203884a9846dbae"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b98ddab3a6fbf75a7ba3c2f949238928"
  }, {
    "url": "logos/8577.png",
    "revision": "21881ca4808ac89c23c8af88ea7466d1"
  }, {
    "url": "logos/6454.png",
    "revision": "ff1263dbf48a2bfc188901e9314e203b"
  }, {
    "url": "logos/614354.png",
    "revision": "4c7459885aad543f2022d53f95f6b8d6"
  }, {
    "url": "logos/582749.png",
    "revision": "bcd3ab1a1dad0b45f6e85cfdbaa808b7"
  }, {
    "url": "logos/582739.png",
    "revision": "03270581a61ee6fd5f613d4658026b86"
  }, {
    "url": "logos/550433.png",
    "revision": "f454ef3c64afb1a8a0a0becb815da5f1"
  }, {
    "url": "logos/4397.png",
    "revision": "6a9451ebaf94f6c5f68c9fce76d36f78"
  }, {
    "url": "logos/421346.png",
    "revision": "883b174594bd0f7b47a1f2b3869eedfe"
  }, {
    "url": "logos/2530.png",
    "revision": "0b97ebda63a4740fcb10172a3dd613c2"
  }, {
    "url": "logos/2529.png",
    "revision": "31f2da399089c5b41a431ecc45774174"
  }, {
    "url": "logos/205687.png",
    "revision": "1ff67f91df4d212ff2a8f89e6d44b181"
  }, {
    "url": "logos/205686.png",
    "revision": "5c210dcf8de9e5e0d856ca06a533a536"
  }, {
    "url": "logos/198616.png",
    "revision": "9eddbfe6fd8a60e734f19057adddc219"
  }, {
    "url": "logos/1787233.png",
    "revision": "7e32c81b03dc43f391e54affc52aff9e"
  }, {
    "url": "logos/177356.png",
    "revision": "1f12cdb65752739435ee194e2b5baa58"
  }, {
    "url": "logos/176352.png",
    "revision": "fb072f8dc40d99c65cc461982b101a04"
  }, {
    "url": "logos/1699505.png",
    "revision": "899ef4cb78a9877e9fed14401dccf18a"
  }, {
    "url": "logos/165228.png",
    "revision": "8a3613542a214a99209f8a3dde275e63"
  }, {
    "url": "logos/1523706.png",
    "revision": "e17afc72d8afb145c0963231b1be2a03"
  }, {
    "url": "logos/150414.png",
    "revision": "4f27093d3a73619ba103a267dd81ae0c"
  }, {
    "url": "logos/102145.png",
    "revision": "5789363c3948ded34c1e104c48d2f3ab"
  }, {
    "url": "logos/102141.png",
    "revision": "15029d37ba2983683864634eb2189b24"
  }, {
    "url": "logos/102119.png",
    "revision": "a9e7c4a1caad02fac26dfffcd3c74d52"
  }, {
    "url": "logos/102117.png",
    "revision": "7eeb905822857281c1b64811135146cb"
  }, {
    "url": "logos/102111.png",
    "revision": "7994bd5002197b93fb115b25cb42410f"
  }, {
    "url": "logos/101919.png",
    "revision": "ffc31fd9cf522841c89227d5cea01de3"
  }, {
    "url": "logos/101918.png",
    "revision": "72f41e382a6f7595525fa53c9fbaabaa"
  }, {
    "url": "logos/101916.png",
    "revision": "0252d9b4f1f98b8cb35bb3bad9abd1f9"
  }, {
    "url": "logos/101915.png",
    "revision": "2c41ee69a0c9fb2f260a595cec625431"
  }, {
    "url": "logos/101911.png",
    "revision": "923e3999f48afb0190265c3f0c0d7b25"
  }, {
    "url": "logos/101904.png",
    "revision": "f3f11f109969c14ceef091b07efd2129"
  }, {
    "url": "logos/101897.png",
    "revision": "8f32f6ba828d312d43fe8e24c2328ee9"
  }, {
    "url": "logos/101895.png",
    "revision": "7f0222ec15183ef8d598788e0cd17cf6"
  }, {
    "url": "logos/101656.png",
    "revision": "8b4a799fec3e24f722e1c8bb100797be"
  }, {
    "url": "logos/101614.png",
    "revision": "2a14ef61d477526989935a7d8ad65efc"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-o0lpTDsk.js",
    "revision": null
  }, {
    "url": "assets/index-Bph1cdCd.css",
    "revision": null
  }, {
    "url": "assets/aistudio/alzaeem_3ee3712f.html",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b98ddab3a6fbf75a7ba3c2f949238928"
  }, {
    "url": "icon.svg",
    "revision": "44ab78f7df9dbb198203884a9846dbae"
  }, {
    "url": "pwa-192x192.png",
    "revision": "7be2ace32e77cc64732351e8a1d4f720"
  }, {
    "url": "pwa-512x512.png",
    "revision": "5800944f97ff884a5c4fe60a2bdf50cf"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "afd2d08d313a658586eb20cde378729f"
  }, {
    "url": "manifest.webmanifest",
    "revision": "52e003a15942a14bda139bfed3f054b7"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html")));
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
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
