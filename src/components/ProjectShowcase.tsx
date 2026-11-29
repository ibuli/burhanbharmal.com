import { Link } from '@tanstack/react-router';
import { profile } from '../lib/site';
import { Tags } from './Cards';

const imageWidths: Record<string, readonly number[]> = {
  '/assets/projects/arkive-2.png': [480, 960, 1600],
  '/assets/projects/smartscout--your-ondevice-ai-sidekick-0.jpg': [480, 960, 1280],
};
export function ProjectShowcase() {
  return (
    <div className="showcase-list">
      {profile.projects.slice(0, 3).map((project, index) => (
        <ProjectScene key={project.slug} project={project} index={index} />
      ))}
    </div>
  );
}
function ProjectScene({
  project,
  index,
}: {
  project: (typeof profile.projects)[number];
  index: number;
}) {
  const image = project.gallery?.[index === 0 ? 2 : 0] || `/assets/images/${project.image}`;
  const widths = imageWidths[image];
  const variant = (width: number) => image.replace(/\.[^.]+$/, `-${width}w.webp`);
  const srcSet =
    index === 1
      ? `${variant(384)} 384w, ${image} 700w`
      : widths?.map((width) => `${variant(width)} ${width}w`).join(', ');
  return (
    <article className={`project-scene scene-${index}`}>
      <Link
        className="scene-visual"
        to="/work/$slug"
        params={{ slug: project.slug }}
        aria-label={`Explore project: ${project.name}`}
      >
        <div className="scene-image">
          <img
            src={widths ? variant(widths[widths.length - 1]) : image}
            srcSet={srcSet}
            sizes={
              index === 1
                ? 'auto, (max-width: 650px) 55vw, 500px'
                : 'auto, (max-width: 650px) 86vw, min(1040px, 80vw)'
            }
            alt={project.alt}
            loading="lazy"
            width={index === 1 ? 700 : index === 2 ? 1280 : 1784}
            height={index === 1 ? 620 : index === 2 ? 720 : 1080}
          />
        </div>
        <span className="scene-open">Explore project</span>
      </Link>
      <div className="scene-copy">
        <div>
          <h3>
            <Link to="/work/$slug" params={{ slug: project.slug }}>
              {project.name}
            </Link>
          </h3>
          <p className="project-category">{project.category}</p>
        </div>
        <div>
          <p>{project.description}</p>
          <Tags items={project.stack} />
        </div>
      </div>
    </article>
  );
}
