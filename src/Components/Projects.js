'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiX, FiChevronLeft, FiChevronRight, FiCopy, FiCheck } from 'react-icons/fi';
import Section from './Section';

/*
  HOW TO ADD YOUR PROJECTS
  - Put images in /public/projects/ and reference them like '/projects/shop-1.jpg'
  - images[0] is the card cover. Add 3 or more images per project.
  - type: 'code'   -> shows languages/stack, GitHub + Live links
  - type: 'design' -> shows colour palette + tools (Figma etc.)
*/
const projects = [
    {
        title: 'Branda',
        category: 'Design',
        type: 'design',
        tags: ['Brand Identity', 'Logo Design', 'Visual Guidelines'],
        images: [
            '/Image/work/Branda (1).jpg',
            '/Image/work/Branda (2).jpg',
            '/Image/work/Branda (3).jpg',
            '/Image/work/Branda (4).jpg',
            '/Image/work/Branda (5).jpg',
            '/Image/work/Branda (6).jpg',
            '/Image/work/Branda (7).jpg',
            '/Image/work/Branda (8).jpg',
            '/Image/work/Branda (9).jpg'
        ],
        description: 'A comprehensive brand identity system including logo design, visual guidelines, color palette, typography, and digital assets for a modern tech startup.',
        problem: 'The client needed a cohesive brand identity that would work across digital and print media while conveying innovation and trust.',
        role: 'Brand Designer',
        result: 'Delivered a complete brand system with 50+ assets including logo variations, brand guidelines, and marketing templates.',
        colors: [
            { name: 'Primary', hex: '#00E5FF' },
            { name: 'Secondary', hex: '#7C3AED' },
            { name: 'Dark', hex: '#0B1020' },
            { name: 'Light', hex: '#F8FAFC' },
            { name: 'Accent', hex: '#F97316' },
        ],
        tools: ['Figma', 'Illustrator', 'Photoshop'],
        code: '#',
        live: '#',
    },
    {
        title: 'Final Year Project',
        category: 'Web',
        type: 'code',
        tags: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
        images: [
            '/Image/work/project3 (1).png',
            '/Image/work/project3 (2).png',
            '/Image/work/project3 (3).png',
            '/Image/work/project3 (4).png',
            '/Image/work/project3 (5).png',
            '/Image/work/project3 (6).png',
            '/Image/work/project3 (7).png',
            '/Image/work/project3 (8).png'
        ],
        description: 'Web-based Seat and Hall Allocation System for examination management. Automates seat assignment, hall allocation, and generates seating plans with real-time conflict detection.',
        problem: 'Manual seat allocation for exams was time-consuming, error-prone, and difficult to manage for large student populations across multiple halls.',
        role: 'Full-Stack Developer',
        result: 'Reduced allocation time from hours to minutes, eliminated seating conflicts, deployed for 5000+ students across 50+ examination halls.',
        stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
        code: '#',
        live: '#',
    },
    {
        title: 'Leave Management System',
        category: 'Web',
        type: 'code',
        tags: ['React', 'Tailwind CSS', 'Dashboard', 'HR'],
        images: [
            '/Image/work/Design (1).png',
            '/Image/work/Design (2).png',
            '/Image/work/Design (3).png',
            '/Image/work/Design (4).png',
            '/Image/work/Design (5).png',
            '/Image/work/Design (6).png'
        ],
        description: 'Employee leave management system with role-based access, approval workflows, calendar integration, and reporting dashboard built with React and Tailwind CSS.',
        problem: 'HR teams struggled with manual leave tracking, approval bottlenecks, and lack of visibility into team availability.',
        role: 'Full-Stack Developer',
        result: 'Automated leave requests and approvals, reduced processing time by 80%, integrated with company calendar and notification system.',
        stack: ['React', 'Tailwind CSS', 'React Query', 'Chart.js', 'Date-fns'],
        code: '#',
        live: '#',
    },
    {
        title: 'Zyonel Platform',
        category: 'Web',
        type: 'code',
        tags: ['Next.js', 'Dashboard', 'Analytics', 'SaaS'],
        images: [
            '/Image/work/zyonel.png',
            '/Image/work/zyonel2.png',
            '/Image/work/iPhone 15 Pro.png',
            '/Image/work/iPhone 16 Pro.png'
        ],
        description: 'SaaS analytics dashboard with real-time data visualization, team collaboration features, and fully responsive design for desktop and mobile.',
        problem: 'SMBs needed an affordable analytics solution that didn\'t require technical expertise to set up and maintain.',
        role: 'Full-Stack Developer',
        result: 'Launched MVP in 8 weeks, acquired 200+ beta users, 92% retention rate after 3 months.',
        stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind', 'Recharts'],
        code: '#',
        live: '#',
    },
    {
        title: 'Training Platform',
        category: 'Web',
        type: 'code',
        tags: ['E-learning', 'React', 'Video', 'Node.js'],
        images: [
            '/Image/work/tranning.jpg',
            '/Image/work/Screenshot 2025-06-30 084902.png',
            '/Image/work/Screenshot 2026-08-10 061105.png',
            '/Image/work/Screenshot 2026-08-09 234114.png'
        ],
        description: 'Corporate training platform with course management, progress tracking, video streaming, and certification system.',
        problem: 'Organizations needed a scalable way to deliver compliance training and track employee completion across departments.',
        role: 'Full-Stack Developer',
        result: 'Reduced training administration overhead by 70%, supported 5000+ concurrent users with video streaming.',
        stack: ['React', 'Node.js', 'MongoDB', 'AWS S3', 'Stripe', 'Socket.io'],
        code: '#',
        live: '#',
    },
];

const filters = ['All', 'Web', 'Mobile', 'Design'];

/* Image with graceful fallback if the file is missing */
function Img({ src, alt, className }) {
    const [failed, setFailed] = useState(false);
    if (failed) {
        return (
            <div className={`grid place-items-center bg-linear-to-br from-accent/30 to-primary/20 font-mono text-slate-300 ${className}`}>
                {'{ preview }'}
            </div>
        );
    }
    return <img src={src} alt={alt} onError={() => setFailed(true)} className={className} draggable={false} />;
}

function InfoBlock({ label, children }) {
    return (
        <div>
            <p className="font-mono text-xs text-primary mb-1.5">{`// ${label}`}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{children}</p>
        </div>
    );
}

function ProjectModal({ project, onClose }) {
    const [index, setIndex] = useState(0);
    const [copied, setCopied] = useState('');
    const total = project.images.length;

    const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
    const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') next();
            if (e.key === 'ArrowLeft') prev();
        };
        window.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [onClose, next, prev]);

    const copyColor = (hex) => {
        try {
            navigator.clipboard.writeText(hex);
            setCopied(hex);
            setTimeout(() => setCopied(''), 1500);
        } catch { }
    };

    const isDesign = project.type === 'design';

    return (
        <motion.div
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={project.title}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, y: 60, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.96 }}
                transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                className="glass relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-primary/30 shadow-2xl shadow-primary/10"
            >
                {/* Top bar */}
                <div className="sticky top-0 z-20 flex items-center justify-between px-5 py-3 bg-black/60 backdrop-blur border-b border-white/10">
                    <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                        <span className="flex gap-1.5">
                            <i className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                            <i className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                            <i className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                        </span>
                        <span className="truncate">~/projects/{project.title.toLowerCase().replace(/\s+/g, '-')}</span>
                    </div>
                    <button onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg hover:bg-white/10 hover:text-primary transition">
                        <FiX size={20} />
                    </button>
                </div>

                {/* Gallery */}
                <div className="p-5 pb-0">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-black/40 border border-white/10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                className="absolute inset-0"
                                initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
                                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, x: -40, filter: 'blur(6px)' }}
                                transition={{ duration: 0.35 }}
                            >
                                <Img src={project.images[index]} alt={`${project.title} screenshot ${index + 1}`} className="h-full w-full object-cover" />
                            </motion.div>
                        </AnimatePresence>

                        {total > 1 && (
                            <>
                                <button onClick={prev} aria-label="Previous image"
                                    className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center h-10 w-10 rounded-full bg-black/60 backdrop-blur border border-white/10 hover:border-primary hover:text-primary transition">
                                    <FiChevronLeft size={20} />
                                </button>
                                <button onClick={next} aria-label="Next image"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center h-10 w-10 rounded-full bg-black/60 backdrop-blur border border-white/10 hover:border-primary hover:text-primary transition">
                                    <FiChevronRight size={20} />
                                </button>
                            </>
                        )}

                        <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2.5 py-1 font-mono text-xs text-primary">
                            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                        </span>
                    </div>

                    {/* Thumbnails */}
                    <div className="flex gap-3 mt-3 overflow-x-auto pb-1">
                        {project.images.map((src, i) => (
                            <button key={i} onClick={() => setIndex(i)} aria-label={`View image ${i + 1}`}
                                className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition ${i === index ? 'border-primary' : 'border-white/10 opacity-60 hover:opacity-100'}`}>
                                <Img src={src} alt="" className="h-full w-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Details */}
                <motion.div
                    className="p-5 sm:p-6"
                    initial="hidden"
                    animate="show"
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
                >
                    <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <span className="font-mono text-xs text-primary">{`<${isDesign ? 'design' : 'code'} />`} · {project.category}</span>
                            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">{project.title}</h3>
                        </div>
                        <div className="flex gap-3">
                            <a href={project.code} target="_blank" rel="noreferrer"
                                className="flex items-center gap-2 rounded-lg glass px-4 py-2 text-sm font-mono hover:text-primary">
                                <FaGithub size={16} /> {isDesign ? 'Source' : 'Code'}
                            </a>
                            <a href={project.live} target="_blank" rel="noreferrer"
                                className="flex items-center gap-2 rounded-lg bg-primary text-ink px-4 py-2 text-sm font-mono font-bold">
                                <FiExternalLink size={16} /> {isDesign ? 'View Design' : 'Live Demo'}
                            </a>
                        </div>
                    </motion.div>

                    <motion.p variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} className="mt-4 text-slate-300 leading-relaxed">
                        {project.description}
                    </motion.p>

                    <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} className="grid sm:grid-cols-3 gap-5 mt-6">
                        <InfoBlock label="problem">{project.problem}</InfoBlock>
                        <InfoBlock label="my_role">{project.role}</InfoBlock>
                        <InfoBlock label="result">{project.result}</InfoBlock>
                    </motion.div>

                    {/* Tech stack OR colour palette */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} className="mt-6 pt-5 border-t border-white/10">
                        {isDesign ? (
                            <>
                                <p className="font-mono text-xs text-primary mb-3">{'// colour_palette'} <span className="text-slate-500">(click to copy)</span></p>
                                <div className="flex flex-wrap gap-3">
                                    {project.colors?.map((c) => (
                                        <button key={c.hex} onClick={() => copyColor(c.hex)}
                                            className="group flex items-center gap-3 rounded-xl glass px-3 py-2 hover:border-primary/50 transition">
                                            <span className="h-9 w-9 rounded-lg border border-white/20" style={{ background: c.hex }} />
                                            <span className="text-left">
                                                <span className="block text-xs text-slate-400">{c.name}</span>
                                                <span className="flex items-center gap-1.5 font-mono text-sm text-white">
                                                    {c.hex.toUpperCase()}
                                                    {copied === c.hex ? <FiCheck size={12} className="text-primary" /> : <FiCopy size={12} className="opacity-0 group-hover:opacity-100 transition" />}
                                                </span>
                                            </span>
                                        </button>
                                    ))}
                                </div>
                                {project.tools && (
                                    <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
                                        {project.tools.map((t) => (
                                            <span key={t} className="rounded-full bg-primary/10 text-primary px-3 py-1">{t}</span>
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <>
                                <p className="font-mono text-xs text-primary mb-3">{'// tech_stack'}</p>
                                <div className="flex flex-wrap gap-2 font-mono text-xs">
                                    {project.stack?.map((t, i) => (
                                        <motion.span key={t}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.5 + i * 0.07 }}
                                            className="rounded-full bg-primary/10 text-primary px-3 py-1 border border-primary/20">
                                            {t}
                                        </motion.span>
                                    ))}
                                </div>
                            </>
                        )}
                    </motion.div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
}

export default function Projects() {
    const [filter, setFilter] = useState('All');
    const [selected, setSelected] = useState(null);
    const shown = projects.filter((p) => filter === 'All' || p.category === filter);

    return (
        <Section id="projects" tag="Projects" title="Featured" highlight="Work">
            <div className="flex flex-wrap justify-center gap-3 mb-10 font-mono text-sm">
                {filters.map((f) => (
                    <button key={f} onClick={() => setFilter(f)}
                        className={`rounded-lg px-5 py-2 ${filter === f ? 'bg-primary text-ink font-bold' : 'glass hover:text-primary'}`}>
                        {f}
                    </button>
                ))}
            </div>

            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                    {shown.map((p) => (
                        <motion.article
                            key={p.title}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            whileHover={{ y: -8 }}
                            onClick={() => setSelected(p)}
                            onKeyDown={(e) => { if (e.key === 'Enter') setSelected(p); }}
                            tabIndex={0}
                            role="button"
                            aria-label={`Open ${p.title} details`}
                            className="group glass relative rounded-2xl overflow-hidden cursor-pointer hover:border-primary/50"
                        >
                            {/* Image with slow zoom-out on hover */}
                            <div className="relative h-44 overflow-hidden bg-black/30">
                                <Img
                                    src={p.images[0]}
                                    alt={p.title}
                                    className="h-full w-full object-cover scale-125 transition-transform duration-1200 ease-out group-hover:scale-100"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                                {/* scan-line sweep */}
                                <span className="pointer-events-none absolute inset-x-0 -top-1/2 h-1/2 bg-linear-to-b from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-y-[300%] transition-all duration-1400 ease-in-out" />

                                {/* corner brackets */}
                                <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="pointer-events-none absolute left-3 bottom-3 h-4 w-4 border-l-2 border-b-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <span className="absolute bottom-3 left-4 font-mono text-xs text-primary opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                                    {'> view_project()'}
                                </span>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-bold text-white">{p.title}</h3>
                                    <div className="flex gap-3">
                                        <a href={p.code} onClick={(e) => e.stopPropagation()} aria-label={`${p.title} code`} className="hover:text-primary"><FaGithub size={20} /></a>
                                        <a href={p.live} onClick={(e) => e.stopPropagation()} aria-label={`${p.title} live demo`} className="hover:text-primary"><FiExternalLink size={20} /></a>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-400 mt-3">{p.description}</p>
                                <div className="flex flex-wrap gap-2 mt-4 font-mono text-xs">
                                    {p.tags.map((tag) => (
                                        <span key={tag} className="rounded-full bg-primary/10 text-primary px-3 py-1">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </motion.div>

            <AnimatePresence>
                {selected && <ProjectModal key={selected.title} project={selected} onClose={() => setSelected(null)} />}
            </AnimatePresence>
        </Section>
    );
}