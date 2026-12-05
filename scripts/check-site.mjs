import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const { projects, certificates, education, profile } = await server.ssrLoadModule('/src/data/profile.js');
  const html = renderToStaticMarkup(React.createElement(App));
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'No debe haber identificadores duplicados');
  const links = [...html.matchAll(/\bhref="([^"]+)"/g)].map((match) => match[1]);
  for (const href of links.filter((value) => value.startsWith('#'))) {
    assert(ids.includes(href.slice(1)), `Destino inexistente: ${href}`);
  }
  const renderedResources = [...html.matchAll(/\b(?:src|href)="([^"#]+)"/g)].map((match) => match[1]).filter((value) => !/^[a-z][a-z\d+.-]*:/i.test(value));
  const resources = [...new Set([
    ...renderedResources.map((resource) => resource.replace(/^\.\//, '').replace(/^\//, '')),
    ...projects.flatMap((project) => project.images.map((image) => image.src)),
    ...certificates.map((certificate) => certificate.file),
    ...education.flatMap((item) => item.certificate ? [item.certificate] : []),
  ])];
  for (const resource of resources) {
    assert(existsSync(resolve('public', resource.replace(/^\.\//, '').replace(/^\//, ''))), `Recurso local inexistente: ${resource}`);
  }
  for (const href of links.filter((value) => /^https?:/.test(value))) {
    assert.equal(new URL(href).protocol, 'https:', `Enlace externo sin HTTPS: ${href}`);
  }
  assert(links.some((href) => href.startsWith('https://www.linkedin.com/in/')), 'Debe existir el enlace a LinkedIn');
  assert(links.includes(`mailto:${profile.email}`), 'Debe existir el enlace al correo proporcionado');
  for (const project of projects) {
    if (project.demo) assert(links.includes(project.demo), `Falta el enlace a la demo de ${project.title}`);
    if (project.repository) assert(links.includes(project.repository), `Falta el enlace al repositorio de ${project.title}`);
  }
  assert(!html.includes('<iframe'), 'La página no debe cargar vistas previas con iframe');
  const legacy = { 'sobre_mi.html': 'sobre-mi', 'formacion_academica.html': 'formacion', 'logros_habilidades.html': 'habilidades', 'portafolio.html': 'proyectos' };
  for (const [file, id] of Object.entries(legacy)) {
    const page = readFileSync(file, 'utf8');
    assert(page.includes(`url=./#${id}`) && ids.includes(id), `Redirección incorrecta: ${file}`);
  }
  console.log(`Verificado: ${links.length} enlaces, ${resources.length} recursos locales y ${Object.keys(legacy).length} rutas anteriores.`);
} finally {
  await server.close();
}
