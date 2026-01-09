import React from 'react';
import { motion } from 'framer-motion';
import {
    Stethoscope,
    Heart,
    Scissors,
    Church,
    ArrowRight,
    Sparkles,
    MessageCircle,
    CheckCircle2
} from 'lucide-react';

const RealWorldCard = ({ category, icon: Icon, title, description, prompt, result, color }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="card"
    >
        <div className={`category-chip`} style={{ backgroundColor: color }}>
            <Icon size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            {category}
        </div>
        <h3 className="text-2xl font-bold mb-3">{title}</h3>
        <p className="text-gray-500 text-sm mb-6">{description}</p>

        <div className="example-box">
            <span className="prompt-tag">The Prompt</span>
            <p className="prompt-text italic">"{prompt}"</p>
        </div>

        <div className="mt-6 flex items-start gap-3">
            <CheckCircle2 size={18} className="text-green-500 mt-1 flex-shrink-0" />
            <div>
                <p className="font-semibold text-sm">How it saves your day:</p>
                <p className="text-sm text-gray-600 mt-1">{result}</p>
            </div>
        </div>
    </motion.div>
);

export default function App() {
    return (
        <div className="container">
            <section className="hero">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="leading-tight">
                        Actually useful. <br />
                        <span style={{ color: '#a78bfa' }}>Not just another app.</span>
                    </h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
                        Antigravity doesn't just "chat." It understands your life as an FNP, creator, and mom.
                        Here is exactly how it works for you—today.
                    </p>
                    <a href="#examples" className="btn">
                        See Real Examples
                    </a>
                </motion.div>
            </section>

            <div id="examples" className="grid">
                <RealWorldCard
                    category="Clinical Workflow"
                    icon={Stethoscope}
                    color="#dbeafe"
                    title="Patient Education, Simplified"
                    description="Transforming complex medical jargon into something a patient can actually use at home."
                    prompt="Write a 1-page guide for a newly diagnosed T2DM patient. Use a 5th-grade reading level, focus on small dietary wins, and include a 'when to call me' section."
                    result="Antigravity drafts a clear, empathetic guide in your clinic's voice, saving you 20 minutes of typing or searching for brochures."
                />

                <RealWorldCard
                    category="Household Ops"
                    icon={Heart}
                    color="#fce7f3"
                    title="The 'Mental Load' Lifter"
                    description="Taking the thinking out of the logistics that keep our family running."
                    prompt="Check the school menu I uploaded. For the days they're serving stuff the kids won't eat, give me 3 easy lunchbox ideas that use the leftover rotisserie chicken from Sunday."
                    result="It Cross-references your calendar and pantry to give you a grocery list for exactly what's missing. No more 'What's for lunch?' panic."
                />

                <RealWorldCard
                    category="Creative Projects"
                    icon={Scissors}
                    color="#fef3c7"
                    title="Cricut Project Prep"
                    description="The technical assistant for your crafts, from measurements to design."
                    prompt="I'm making custom 12oz water bottles for the soccer team. Give me 5 font pairings that are easy to weed, and tell me the exact width I should set in Design Space for a 3-inch name."
                    result="It eliminates wasted vinyl by giving you precise specs and 'weed-friendly' font suggestions before you hit cut."
                />

                <RealWorldCard
                    category="Spiritual Life"
                    icon={Church}
                    color="#d1fae5"
                    title="A Morning Worth Having"
                    description="Making space for your faith even when the house is chaotic."
                    prompt="I have 10 minutes before the kids wake up. Give me a short devotional on 'Finding Peace in the Chaos' based on the Book of James, plus a prayer prompt for my patients today."
                    result="It curates a focused, meaningful start to your day that's tailored to your current heart-space and profession."
                />
            </div>

            <section className="py-24 text-center">
                <div className="max-w-xl mx-auto">
                    <Sparkles className="mx-auto mb-6 text-yellow-400" size={32} />
                    <h2 className="text-3xl font-bold mb-4">Why it beats ChatGPT:</h2>
                    <p className="text-gray-500 leading-relaxed mb-8">
                        ChatGPT doesn't know you're an FNP. It doesn't know your kids' names or your Cricut mat size.
                        <strong> Antigravity remembers.</strong> It connects the dots between your work, your hobbies, and your family so you don't have to keep explaining.
                    </p>
                    <p className="font-bold text-lg">"Because you do the work of three people. <br /> You deserve a partner that can keep up."</p>
                </div>
            </section>

            <footer className="py-12 border-t border-gray-100 text-center text-gray-400 text-sm">
                Built for the Heart of the Home &bull; 2026
            </footer>

            <style dangerouslySetInnerHTML={{
                __html: `
        .mt-1 { margin-top: 0.25rem; }
        .mt-6 { margin-top: 1.5rem; }
        .mb-3 { margin-bottom: 0.75rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-10 { margin-bottom: 2.5rem; }
        .italic { font-style: italic; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .text-gray-500 { color: #6b7280; }
        .text-gray-600 { color: #4b5563; }
        .text-green-500 { color: #22c55e; }
        .font-semibold { font-weight: 600; }
        .font-bold { font-weight: 700; }
        .text-2xl { font-size: 1.5rem; }
        .text-3xl { font-size: 1.875rem; }
        .leading-tight { line-height: 1.25; }
        .flex-shrink-0 { flex-shrink: 0; }
      `}} />
        </div>
    );
}
