'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/content/site';
import { yamPortfolioCategories, yamProjects } from '@/content/yam-portfolio';
import { Arrow } from './Arrow';
import { Reveal } from './motion/Reveal';

export function YamProjectGallery({ featured = false }: { featured?: boolean }) {
  const [category, setCategory] = useState('All projects');
  const [selected, setSelected] = useState<string | null>(null);
  const [drawing, setDrawing] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const releaseScroll = useRef<(() => void) | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const project = yamProjects.find((item) => item.id === selected);
  const projects = featured
    ? [yamProjects[1], yamProjects[0], yamProjects[5]]
    : yamProjects.filter((item) => category === 'All projects' || item.category === category);
  function move(direction: number) {
    if (project)
      setDrawing((value) => (value + direction + project.images.length) % project.images.length);
  }
  function restoreScroll() {
    releaseScroll.current?.();
    releaseScroll.current = null;
  }
  function closeGallery() {
    dialog.current?.close();
    restoreScroll();
    setSelected(null);
  }
  useEffect(() => {
    const element = dialog.current;
    if (!project || !element) return;
    const position = window.scrollY;
    const body = document.body;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      overflow: body.style.overflow,
    };
    Object.assign(body.style, {
      position: 'fixed',
      top: `-${position}px`,
      left: '0',
      right: '0',
      overflow: 'hidden',
    });
    element.showModal();
    releaseScroll.current = () => {
      Object.assign(body.style, previous);
      window.scrollTo({ top: position, behavior: 'instant' });
      opener.current?.focus({ preventScroll: true });
    };
    return () => {
      element.close();
      restoreScroll();
    };
  }, [project]);
  return (
    <>
      {!featured && (
        <div
          className="yam-portfolio-filters"
          role="group"
          aria-label="Filter portfolio by project type"
        >
          {yamPortfolioCategories.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      )}
      {!featured && (
        <p className="yam-portfolio-count" role="status">
          {projects.length} {projects.length === 1 ? 'project' : 'projects'}
        </p>
      )}
      <div className="yam-project-grid">
        {projects.map((item, index) => (
          <Reveal key={item.id} delay={index * 50}>
            <button
              type="button"
              className="yam-project-card"
              aria-haspopup="dialog"
              aria-label={`View ${item.title} gallery, ${item.images.length} drawings`}
              onClick={(event) => {
                opener.current = event.currentTarget;
                setDrawing(0);
                setSelected(item.id);
              }}
            >
              <span className="yam-project-cover">
                <Image
                  src={asset(item.cover)}
                  alt={`${item.title} takeoff drawing`}
                  width={1080}
                  height={1080}
                  loading="lazy"
                  sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw"
                />
              </span>
              <span className="yam-project-description">
                <span className="eyebrow">{item.category}</span>
                <span className="yam-project-title">{item.title}</span>
                <span className="yam-project-action">
                  View {item.images.length} drawings <Arrow />
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="yam-gallery-dialog"
        aria-labelledby="yam-gallery-title"
        onClose={() => {
          restoreScroll();
          setSelected(null);
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeGallery();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeGallery();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            move(event.key === 'ArrowRight' ? 1 : -1);
          }
        }}
      >
        {project && (
          <div className="yam-gallery-content">
            <div className="yam-gallery-header">
              <div>
                <p className="eyebrow">{project.category} · Project gallery</p>
                <h2 id="yam-gallery-title">{project.title}</h2>
              </div>
              <button
                type="button"
                className="yam-gallery-close"
                aria-label="Close project gallery"
                autoFocus
                onClick={closeGallery}
              >
                ✕
              </button>
            </div>
            <div
              className="yam-gallery-drawing"
              onTouchStart={(event) => {
                touch.current =
                  event.touches.length === 1
                    ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
                    : null;
              }}
              onTouchEnd={(event) => {
                const start = touch.current;
                touch.current = null;
                if (!start || !event.changedTouches[0]) return;
                const dx = event.changedTouches[0].clientX - start.x;
                const dy = event.changedTouches[0].clientY - start.y;
                if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
              }}
            >
              <Image
                key={project.images[drawing]}
                src={asset(project.images[drawing])}
                alt={`${project.title} — drawing ${drawing + 1} of ${project.images.length}`}
                width={1080}
                height={1080}
                sizes="(max-width: 760px) 95vw, 1000px"
              />
            </div>
            <div className="yam-gallery-controls">
              <button type="button" aria-label="Previous drawing" onClick={() => move(-1)}>
                ←
              </button>
              <p role="status">
                Drawing {drawing + 1} of {project.images.length}
              </p>
              <button type="button" aria-label="Next drawing" onClick={() => move(1)}>
                →
              </button>
              <a href={asset(project.images[drawing])} target="_blank" rel="noopener noreferrer">
                Open full-size drawing <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            <div className="yam-gallery-thumbnails" role="group" aria-label="Choose a drawing">
              {project.images.map((image, index) => (
                <button
                  type="button"
                  key={image}
                  aria-label={`View drawing ${index + 1}`}
                  aria-pressed={drawing === index}
                  onClick={() => setDrawing(index)}
                >
                  <Image
                    src={asset(project.thumbnails[index])}
                    alt=""
                    width={1080}
                    height={1080}
                    loading="lazy"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
