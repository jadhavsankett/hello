import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const heroVideo = '../../../public/video.mp4'; // placeholder
const socialshort = '../../../public/addedsound_1.mp4';
const socialshort2 = '../../../public/Sequence.mp4';
const socialshort3 = '../../../public/ads.mp4';
const socialshort4 = '../../../public/so.mp4';

const video1 = '../../../public/Fastest.mp4'; // placeholder
const video2 = '../../../public/toking.mp4'; // placeholder 
const video3 = '../../../public/podcasttra.mp4'; // placeholder
const video4 = '../../../public/finalOP.mp4'; // placeholder

const SHOWREEL = {
    title: 'Showreel — Highlights',
    videoSrc: heroVideo,
    length: '00:45',
};


const SHORT_VIDEOS = [
    { id: 1, title: 'Social Cut', client: 'doumentry style', thumb: 'https://media.assettype.com/freepressjournal/2025-06-11/1m7u2k35/Rapido?width=1200', videoSrc: socialshort, length: '00:34', tags: ['social'] },
    { id: 2, title: 'Promo —', client: 'Podcast edit', thumb: 'https://mir-s3-cdn-cf.behance.net/projects/404/05a1b4234284047.Y3JvcCwxMzgwLDEwODAsMjcwLDA.jpg', videoSrc: socialshort2, length: '00:30', tags: ['cut to create'] },
    { id: 3, title: 'Vertical Ad', client: 'App C', thumb: 'https://i.pinimg.com/1200x/85/9f/5d/859f5dd174271b9fa0e46fb4731be39b.jpg', videoSrc: socialshort3, length: '00:15', tags: ['short', 'social ads'] },
    { id: 4, title: 'motivational cut', client: 'Event D', thumb: 'https://i.pinimg.com/736x/bd/f4/59/bdf4599242715d396418687aaff8433b.jpg', videoSrc: socialshort4, length: '00:20', tags: ['visual effects'] },
];

const LONG_VIDEOS = [
    { id: 'L1', title: 'toking head — "visual effects"', thumb: '../../../public/a.png', videoSrc: video1, length: '04:12', category: 'motion graphics' },
    { id: 'L2', title: 'toking head: "Edit"', thumb: '../../../public/b.png', videoSrc: video2, length: '1:38', category: 'compounding' },
    { id: 'L3', title: 'podcast trailer — "Edit"', thumb: '../../../public/c.png', videoSrc: video3, length: '04:12', category: 'hook' },
    { id: 'L4', title: 'typography : "Edit"', thumb: '../../../public/d.png', videoSrc: video4, length: '1:38', category: 'normal cut' },

];

export default function Home() {
    const [lightbox, setLightbox] = useState(null); // {title, videoSrc}
    const [filter, setFilter] = useState('all');

    const filteredShorts = useMemo(() => {
        if (filter === 'all') return SHORT_VIDEOS;
        return SHORT_VIDEOS.filter(v => v.tags.includes(filter));
    }, [filter]);

    return (
        <div className="min-h-screen bg-neutral-900 text-neutral-100 font-sans leading-relaxed">
            {/* HERO */}
            <header className="relative h-[70vh] md:h-[80vh] overflow-hidden">
                <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-80">
                    <source src='../../../public/hero.mp4' type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/30 to-black/70" />

                <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
                    <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="text-4xl md:text-6xl font-extrabold tracking-tight">
                        Hi, I’m <span className="text-amber-400">Sanket</span>
                    </motion.h1>
                    <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className="mt-4 md:mt-6 max-w-xl text-neutral-200">
                        Video editor & visual storyteller. I craft cinematic promos, punchy social cuts and long-form narratives that connect.
                    </motion.p>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 flex gap-4">
                        <button onClick={() => setLightbox(SHOWREEL)} className="rounded-2xl bg-amber-500 text-neutral-900 px-4 py-2 font-semibold shadow-lg hover:scale-105 transform transition cursor-pointer">Watch Reel</button>
                        <a href="#contact" className="rounded-2xl border border-neutral-600 px-4 py-2">Contact Here</a>
                    </motion.div>
                </div>
            </header>

            <main className="container mx-auto px-6 py-12 space-y-20">
                {/* SHOWREEL */}
                <section>
                    <h2 className="text-2xl font-semibold mb-4">Showreel</h2>
                    <div className="rounded-xl overflow-hidden shadow-2xl">
                        <div className="aspect-video relative">
                            <img
                                src="https://i.pinimg.com/736x/13/45/2e/13452ef9e2e653856844c1ea8cd0c5a2.jpg" // path to your thumbnail
                                alt="Showreel Thumbnail"
                                className="w-full h-full object-cover"
                            />
                            <button
                                onClick={() => setLightbox(SHOWREEL)}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <div className="text-center text-neutral-200/90">
                                    <div className="text-amber-400 text-3xl font-bold mb-2">▶</div>
                                    <div className="text-sm opacity-80">Play Showreel — {SHOWREEL.length}</div>
                                </div>
                            </button>
                        </div>
                    </div>
                </section>


                {/* SHORT VIDEOS */}
                <section>
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold">Shorts & Social</h2>
                        <div className="flex gap-2 items-center">
                            <span className="text-sm opacity-70">Filter:</span>
                            <div className="flex gap-2">
                                <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-md text-sm ${filter === 'all' ? 'bg-neutral-800 border border-neutral-700' : 'border border-neutral-700'}`}>All</button>
                                <button onClick={() => setFilter('social')} className={`px-3 py-1 rounded-md text-sm ${filter === 'social' ? 'bg-neutral-800 border border-neutral-700' : 'border border-neutral-700'}`}>Social</button>
                                <button onClick={() => setFilter('promo')} className={`px-3 py-1 rounded-md text-sm ${filter === 'promo' ? 'bg-neutral-800 border border-neutral-700' : 'border border-neutral-700'}`}>Promo</button>
                                <button onClick={() => setFilter('vertical')} className={`px-3 py-1 rounded-md text-sm ${filter === 'vertical' ? 'bg-neutral-800 border border-neutral-700' : 'border border-neutral-700'}`}>Vertical</button>
                            </div>
                        </div>
                    </div>

                    <motion.div layout className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredShorts.map(v => (
                            <motion.div key={v.id} whileHover={{ scale: 1.02 }} className="rounded-lg overflow-hidden bg-neutral-800 border border-neutral-700">
                                <div className="relative group">
                                    <img src={v.thumb} alt={v.title} className="w-full h-44 object-cover" />
                                    <button onClick={() => setLightbox(v)} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                        <div className="bg-black/60 p-3 rounded-full text-amber-400 text-2xl">▶</div>
                                    </button>
                                </div>
                                <div className="p-3">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="font-semibold">{v.title}</div>
                                            <div className="text-sm opacity-70">{v.client} • {v.length}</div>
                                        </div>
                                        <div className="text-xs px-2 py-1 rounded-md border border-neutral-700">{v.tags[0]}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* LONG VIDEOS */}
                <section>
                    <h2 className="text-2xl font-semibold">Long-form Videos</h2>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {LONG_VIDEOS.map(v => (
                            <motion.article
                                key={v.id}
                                whileHover={{ y: -6 }}
                                className="rounded-xl overflow-hidden bg-neutral-800 border border-neutral-700 shadow-lg flex flex-col"
                            >
                                {/* YouTube-like thumbnail */}
                                <div className="relative aspect-video w-full cursor-pointer">
                                    <img
                                        src={v.thumb}           // your thumbnail image
                                        alt={v.title}
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Play button overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="bg-black/50 rounded-full p-4">
                                            <div className="text-amber-400 text-4xl font-bold">▶</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setLightbox(v)}
                                        className="absolute inset-0 w-full h-full"
                                    >
                                        {/* Invisible button covering the whole thumbnail */}
                                    </button>
                                </div>

                                {/* Content Section */}
                                <div className="p-6 flex-1">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold">{v.title}</h3>
                                            <p className="text-sm opacity-70 mt-1">{v.client} • {v.category}</p>
                                        </div>
                                        <div className="text-sm opacity-70">{v.length}</div>
                                    </div>
                                    <p className="mt-4 text-sm opacity-80">
                                        A longer form edit showcasing pacing, narrative, color grading and audio mixing. Click to open and watch with notes about the process.
                                    </p>
                                    <div className="mt-6 flex gap-3">
                                        <button
                                            onClick={() => setLightbox(v)}
                                            className="px-4 py-2 rounded-md bg-amber-500 text-neutral-900 font-semibold"
                                        >
                                            Watch
                                        </button>
                                        <button className="px-4 py-2 rounded-md border border-neutral-700">
                                            Process & Notes
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </section>


                {/* ANIMATION / VFX */}
                <section>
                    <h2 className="text-2xl font-semibold">Motion Graphics</h2>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            "../../../public/money.mp4",
                            "../../../public/motions.mp4",
                            "https://www.youtube.com/embed/VIDEO_ID_3"
                        ].map((url, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.03 }}
                                className="rounded-lg overflow-hidden bg-neutral-800 border border-neutral-700 p-4 flex flex-col gap-3"
                            >
                                <iframe
                                    src={url}
                                    className="aspect-video rounded-md"
                                    allow="autoplay; fullscreen"
                                ></iframe>
                                <div className="text-sm">Short loop | Title design | Kinetic type</div>
                            </motion.div>
                        ))}
                    </div>
                </section>


                {/* ABOUT & CONTACT */}
                <section id="contact" className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="md:col-span-1">
                        <h2 className="text-2xl font-semibold">About</h2>
                        <p className="mt-4 text-sm opacity-80">I'm a video editor focused on storytelling and craft. I work across commercial, music and documentary projects. I love tight cuts, musical edits and punchy motion design.</p>

                        <div className="mt-6">
                            <h4 className="text-sm uppercase opacity-70">Tools</h4>
                            <ul className="mt-2 text-sm opacity-80 space-y-1">
                                <li>Adobe Premiere Pro • After Effects</li>
                                <li>DaVinci Resolve (basic) • Photoshop </li>
                                <li>Canva • Figma</li>
                            </ul>
                        </div>
                    </div>

                    <div className="md:col-span-2 bg-neutral-800 border border-neutral-700 rounded-xl p-6">
                        <h3 className="text-lg font-semibold">Contact</h3>
                        <p className="text-sm opacity-80 mt-2">
                            Available for freelance and remote gigs. Send a short brief and links to work.
                        </p>

                        <form className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input placeholder="Your name" className="p-3 bg-neutral-900 border border-neutral-700 rounded-md" />
                            <input placeholder="Email" className="p-3 bg-neutral-900 border border-neutral-700 rounded-md" />
                            <input placeholder="Company / Project" className="p-3 bg-neutral-900 border border-neutral-700 rounded-md sm:col-span-2" />
                            <textarea placeholder="Tell me about the project" className="p-3 bg-neutral-900 border border-neutral-700 rounded-md sm:col-span-2" rows={4} />
                            <div className="sm:col-span-2 flex gap-3">
                                <button type="button" className="px-4 py-2 rounded-md bg-amber-500 text-neutral-900 font-semibold cursor-pointer">Send</button>
                                <button type="button" className="px-4 py-2 rounded-md border border-neutral-700">Download CV</button>
                            </div>
                        </form>

                        {/* Social links with icons */}
                        <div className="mt-6 flex items-center gap-4 text-sm opacity-70">
                            <a href="https://www.linkedin.com/in/sanket2x5/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors border p-1.5 rounded">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.07c.67-1.27 2.3-2.6 4.73-2.6 5.06 0 6 3.33 6 7.67V24h-5v-7.33c0-1.75-.03-4-2.44-4-2.44 0-2.82 1.9-2.82 3.87V24h-5V8z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                </section>
            </main>

            <footer className="py-8 text-center text-sm opacity-60 border-t border-neutral-800">© {new Date().getFullYear()} 🌻 — Video Editor</footer>

            {/* LIGHTBOX */}
            <AnimatePresence>
                {lightbox && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                        <motion.div initial={{ y: 20 }} animate={{ y: 0 }} exit={{ y: 20 }} className="w-full max-w-4xl bg-neutral-900 rounded-lg overflow-hidden">
                            <div className="flex items-center justify-between p-3 border-b border-neutral-800">
                                <div>
                                    <div className="font-semibold">{lightbox.title || lightbox.name}</div>
                                    <div className="text-sm opacity-70">{lightbox.client || ''} {lightbox.length ? `• ${lightbox.length}` : ''}</div>
                                </div>
                                <button onClick={() => setLightbox(null)} className="px-3 py-1 rounded-md border border-neutral-700">Close</button>
                            </div>
                            <div className="aspect-video bg-black">
                                <video controls autoPlay className="w-full h-full object-contain bg-black">
                                    <source src={lightbox.videoSrc} type="video/mp4" />
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                            <div className="p-4 text-sm text-neutral-300">Replace this block with process notes, timestamps, and client credits. You can also embed a YouTube/Vimeo iframe here if desired.</div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}
