import { useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';

const layouts = ['List', 'Card', 'Pack'] as const;
const samples = [
  { title: 'Arkive', category: 'Productivity', image: '/assets/projects/arkive-0.png' },
  {
    title: 'Profile Pilot',
    category: 'Developer tools',
    image: '/assets/projects/profile-pilot-quota-walkthrough.webp',
  },
  {
    title: 'SmartScout',
    category: 'On-device AI',
    image: '/assets/projects/smartscout--your-ondevice-ai-sidekick-0.jpg',
  },
  {
    title: 'Worst Place to Work',
    category: 'Community',
    image: '/assets/projects/worst-place-to-work-0.jpg',
  },
];

export function LayoutSwitcherDemo() {
  const [layout, setLayout] = useState<(typeof layouts)[number]>('List');
  const reducedMotion = useReducedMotion();

  return (
    <section className="layout-study" aria-labelledby="layout-study-title">
      <h2 id="layout-study-title">Try the layout switcher</h2>
      <p>Switch between three views of the same projects.</p>
      <fieldset className="layout-study-controls" aria-label="Project layout">
        {layouts.map((option) => (
          <button
            className="button"
            type="button"
            key={option}
            aria-pressed={layout === option}
            onClick={() => setLayout(option)}
          >
            {option}
          </button>
        ))}
      </fieldset>
      <LayoutGroup id="interaction-study">
        <ul className="layout-study-grid" data-layout={layout.toLowerCase()}>
          {samples.map(({ title, category, image }) => (
            <motion.li
              key={title}
              layout={!reducedMotion && 'position'}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            >
              <img src={image} alt="" loading="lazy" decoding="async" />
              <div>
                <h3>{title}</h3>
                <p>{category}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </LayoutGroup>
    </section>
  );
}
