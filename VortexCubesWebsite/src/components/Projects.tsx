import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { adminApi, type AdminProject } from '../lib/api';
import { useProjectModal } from '../contexts/ProjectModalContext';

function ProjectCard({
  project,
  index,
}: {
  project: AdminProject;
  index: number;
}) {
  const { openModal } = useProjectModal();

  const handleCardClick = () => {
    openModal({
      ...project,
      title: project.name,
      fullDescription: project.details || project.description,
    });
  };

  return (
    <motion.div
      className="card gradient-border bg-dark overflow-hidden flex flex-col h-full"
      style={{
        cursor: 'pointer',
        willChange: 'transform',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.05,
        ease: 'easeOut',
      }}
      whileHover={{
        y: -6,
        boxShadow: '0 12px 30px rgba(251, 146, 60, 0.25)',
      }}
      onClick={handleCardClick}
    >
      {/* Card Header */}
      <div className="order-2 px-5 pt-5 pb-5 min-h-[132px]">
        <h3 className="text-base font-semibold gradient-text mb-1 line-clamp-1">
          {project.name}
        </h3>

        <p className="text-sm text-text-light leading-snug line-clamp-2">
          {project.description}
        </p>
      </div>

      {/* Project Image */}
      <div
        className="order-1 mx-5 mt-5 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center relative"
        style={{
          height: '210px',
          minHeight: '210px',
        }}
      >
        {project.image ? (
          <img
            alt={project.name}
            src={project.image}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover block"
            onError={(e) => {
              // Agar image URL localhost pe load na ho sake
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="text-xs text-white/30 tracking-wide">
            No Image Available
          </div>
        )}
      </div>
    </motion.div>
  );
}

const Projects: React.FC = () => {
  const [projectList, setProjectList] = useState<AdminProject[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    adminApi
      .projects()
      .then((res: any) => {
        if (!isMounted) return;

        // Browser console me check karne ke liye
        console.log('Project API Response:', res);

        // Safe extraction (Chahe direct array ho ya object wrapper)
        const items = Array.isArray(res)
          ? res
          : Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res?.projects)
          ? res.projects
          : [];

        setProjectList(items);
      })
      .catch((err) => {
        console.error('Failed to load projects:', err);
        if (isMounted) {
          setErrorMessage(err instanceof Error ? err.message : 'Error fetching projects');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="section bg-dark">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col justify-center items-center text-center gap-y-4 mb-10">
          <div className="badge">
            Portfolio
          </div>

          <h2 className="text-h2 font-bold">
            Recent Projects
          </h2>

          <p className="text-lg text-text-light max-w-3xl">
            Explore our latest work and see how we've helped businesses
            transform their digital presence with innovative solutions and
            cutting-edge technology.
          </p>
        </div>

        {/* Status Handling */}
        {isLoading ? (
          <div className="py-20 text-center text-sm text-white/40">
            Loading latest projects...
          </div>
        ) : errorMessage ? (
          <div className="py-16 text-center text-sm text-red-400 bg-red-500/10 rounded-xl max-w-md mx-auto p-4 border border-red-500/20">
            <p className="font-semibold mb-1">Could not fetch projects</p>
            <p className="text-xs text-white/60">{errorMessage}</p>
          </div>
        ) : projectList.length === 0 ? (
          <div className="py-20 text-center text-sm text-white/40">
            No projects found in database.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectList.slice(0, 6).map((project, index) => (
              <ProjectCard
                key={project.id || (project as any)._id}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-10">
          <motion.a
            href="/portfolio"
            className="btn btn-primary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
          >
            View All Projects
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Projects;