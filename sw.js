/* Changez le numéro de version à chaque mise à jour de l'application */
var VERSION = "preeminence-v25";
var FICHIERS = ["./", "./index.html", "./contenu.js", "./manifest.webmanifest", "./logo.webp", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FICHIERS); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (noms) {
    return Promise.all(noms.filter(function (n) { return n !== VERSION; }).map(function (n) { return caches.delete(n); }));
  }));
  self.clients.claim();
});

/* Réseau d'abord (contenu à jour), cache si hors connexion */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  /* Les gros fichiers (audio, PDF) ne sont pas mis en cache : ils se chargent seulement quand on les ouvre */
  if (e.request.headers.has("range") || /\.(mp3|pdf)$/i.test(new URL(e.request.url).pathname)) return;
  e.respondWith(
    fetch(e.request).then(function (rep) {
      var copie = rep.clone();
      caches.open(VERSION).then(function (c) { c.put(e.request, copie); });
      return rep;
    }).catch(function () {
      return caches.match(e.request).then(function (r) { return r || caches.match("./index.html"); });
    })
  );
});
