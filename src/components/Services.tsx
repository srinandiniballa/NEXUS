import React from 'react';
import { motion } from 'motion/react';
import { PenTool, Share2, Search, Cpu, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Copywriting',
    description: 'Words that sell. We craft compelling narratives that resonate with your audience and drive action.',
    icon: PenTool,
    color: 'emerald',
    features: ['Sales Pages', 'Email Campaigns', 'Brand Voice']
  },
  {
    title: 'Social Strategy',
    description: 'Dominate the feed. Data-backed social media management that builds community and brand loyalty.',
    icon: Share2,
    color: 'indigo',
    features: ['Content Planning', 'Community Management', 'Paid Social']
  },
  {
    title: 'SEO Optimization',
    description: 'Get found first. Technical and on-page SEO strategies to climb the search rankings organically.',
    icon: Search,
    color: 'cyan',
    features: ['Keyword Research', 'Technical Audits', 'Link Building']
  },
  {
    title: 'Workflow Automation',
    description: 'Work smarter, not harder. Custom AI-driven workflows to streamline your marketing operations.',
    icon: Cpu,
    color: 'rose',
    features: ['CRM Integration', 'AI Chatbots', 'Lead Nurturing']
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 max-w-2xl mx-auto"
          >
            We don't just provide services; we build systems for sustainable growth.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-emerald-500/30 transition-all group"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-${service.color}-500/10 text-${service.color}-400 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs text-zinc-500">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
