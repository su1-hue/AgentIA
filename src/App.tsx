/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const BACKGROUND_IMAGE = '/assets/aistudio/image_1d968f8f.png';
const HERO_IMAGE = '/assets/aistudio/image_5a13c413.png';

const PARAGRAPHS = [
  '',
];

export default function App() {
  return (
    <div className="relative min-h-screen w-full">
      <img
        src={BACKGROUND_IMAGE}
        alt="Server room background"
        className="scene-layer z-0"
        referrerPolicy="no-referrer"
        draggable={false}
      />

      <main className="relative z-10 bg-transparent pb-[14vh]">
        <section className="hero-frame bg-transparent">
          <div className="hero-aspect-wrapper">
            <img
              src={HERO_IMAGE}
              alt="AGENTiA — The Enterprise AI Operating System"
              className="hero-image"
              referrerPolicy="no-referrer"
              draggable={false}
            />
          </div>
        </section>

        <section className="text-column bg-transparent text-center">
          <h1 className="editorial-heading font-semibold tracking-tight text-slate-50 mb-8 sm:mb-10">
            
          </h1>
          <div className="editorial-body space-y-6 text-slate-200/95 tracking-[0.01em]">
            {PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
