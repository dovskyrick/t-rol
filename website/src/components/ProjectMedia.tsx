import type { Project } from '../lib/types';
import ArmMark from './ArmMark';

export default function ProjectMedia({ project }: { project: Project }) {
  return (
    <figure className="media">
      {project.imageUrl
        ? <img src={project.imageUrl} alt={project.name} loading="lazy" />
        : <ArmMark />}
    </figure>
  );
}
