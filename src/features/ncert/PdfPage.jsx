import React, { useEffect, useRef, useState } from 'react';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = worker;
const assets = import.meta.env.BASE_URL + 'pdfjs/';

function PageCanvas({ doc, number, width, height, title }) {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!width || !height) return;
    let active = true;
    let render;
    const canvas = canvasRef.current;
    async function paint() {
      const page = await doc.getPage(number);
      if (!active) return;
      const natural = page.getViewport({ scale: 1 });
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const scale = pixelRatio * Math.min(width / natural.width, height / natural.height);
      const viewport = page.getViewport({ scale });
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      render = page.render({ canvas, viewport });
      await render.promise;
    }
    paint().catch(() => { if (active) setFailed(true); });
    return () => {
      active = false;
      render?.cancel();
      canvas.width = 0;
      canvas.height = 0;
    };
  }, [doc, number, width, height]);

  return <>
    <canvas ref={canvasRef} hidden={failed} role="img" aria-label={`${title}, page ${number}`} />
    {failed && <p role="status">Page {number} could not be displayed. You can still download the PDF.</p>}
  </>;
}

export default function PdfPage({ url, title, initialPage = 1, onError, onPage }) {
  const reader = useRef(null);
  const errorHandler = useRef(onError);
  const [documentInfo, setDocumentInfo] = useState(null);
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(() => new Set());

  useEffect(() => {
    const task = getDocument({ url, cMapUrl: assets + 'cmaps/', cMapPacked: true,
      standardFontDataUrl: assets + 'standard_fonts/', wasmUrl: assets + 'wasm/', iccUrl: assets + 'iccs/' });
    let active = true;
    async function load() {
      const doc = await task.promise;
      if (!active) return;
      const start = Math.min(initialPage, doc.numPages);
      const page = await doc.getPage(start);
      if (!active) return;
      const size = page.getViewport({ scale: 1 });
      setDocumentInfo({ doc, start, aspectRatio: size.width / size.height });
    }
    load().catch(() => { if (active) errorHandler.current(); });
    return () => { active = false; task.destroy(); };
  }, [url, initialPage]);

  useEffect(() => {
    if (!documentInfo) return;
    const container = reader.current;
    const pages = Array.from(container.querySelectorAll('[data-pdf-page]'));
    const start = pages[documentInfo.start - 1];
    container.scrollTop = start.getBoundingClientRect().top - container.getBoundingClientRect().top;
    let lastPage = documentInfo.start;
    onPage?.(lastPage);
    function track() {
      const top = container.getBoundingClientRect().top + 8;
      const index = pages.findIndex(page => page.getBoundingClientRect().bottom > top);
      if (index >= 0 && lastPage !== index + 1) { lastPage = index + 1; onPage?.(lastPage); }
    }
    container.addEventListener('scroll', track, {passive:true});
    const resize = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    resize.observe(pages[0]);
    const observer = new IntersectionObserver(entries => {
      setVisible(previous => {
        const next = new Set(previous);
        for (const entry of entries) {
          const number = Number(entry.target.dataset.pdfPage);
          if (entry.isIntersecting) next.add(number);
          else next.delete(number);
        }
        return next;
      });
    }, { root: container, rootMargin: '300px 0px' });
    pages.forEach(page => observer.observe(page));
    return () => { container.removeEventListener('scroll', track); observer.disconnect(); resize.disconnect(); };
  }, [documentInfo]);

  if (!documentInfo) return <p className="nc-pdf-status" role="status">Opening PDF…</p>;
  const { doc, aspectRatio } = documentInfo;
  return <>
    <div className="nc-pdf-status">{doc.numPages} {doc.numPages === 1 ? 'page' : 'pages'}</div>
    <div ref={reader} className="nc-pdf-scroll" tabIndex={0} aria-label={`${title} PDF`}>
      {Array.from({ length: doc.numPages }, (_, index) => {
        const number = index + 1;
        return <div key={number} className="nc-page" data-pdf-page={number} style={{ aspectRatio }}>
          {visible.has(number) && <PageCanvas doc={doc} number={number} title={title} width={width} height={width / aspectRatio} />}
        </div>;
      })}
    </div>
  </>;
}
