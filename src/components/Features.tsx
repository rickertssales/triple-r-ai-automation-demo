import { Bot, TrendingUp, Zap, Link2, BarChart3, Clock, Globe, Palette } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Custom Websites',
    description: 'Beautiful, responsive websites built with modern technologies. Fast, secure, and optimized for conversions.',
    color: 'blue'
  },
  {
    icon: Palette,
    title: 'Modern Design',
    description: 'Stunning UI/UX design that captivates visitors and drives engagement. Every pixel crafted to perfection.',
    color: 'cyan'
  },
  {
    icon: Bot,
    title: 'AI Chat Agents',
    description: 'Custom-trained chatbots that understand your business and engage customers with human-like conversations.',
    color: 'blue'
  },
  {
    icon: TrendingUp,
    title: 'Lead Generation',
    description: 'Intelligent systems that capture, qualify, and nurture leads automatically while you focus on closing deals.',
    color: 'cyan'
  },
  {
    icon: Link2,
    title: 'CRM Integration',
    description: 'Seamlessly connect with your existing tools. Works with Salesforce, HubSpot, Pipedrive, and more.',
    color: 'blue'
  },
  {
    icon: Zap,
    title: 'Full Automation',
    description: 'Eliminate repetitive tasks with smart automation. From websites to workflows, we build complete digital ecosystems.',
    color: 'cyan'
  }
];

export default function Features() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Complete Digital Solutions
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From stunning websites to powerful AI automation, everything you need to dominate online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const glowClass = feature.color === 'blue' ? 'group-hover:glow-blue' : 'group-hover:glow-cyan';
            const iconColor = feature.color === 'blue' ? 'text-blue-400' : 'text-cyan-400';
            const bgColor = feature.color === 'blue' ? 'bg-blue-500/10' : 'bg-cyan-500/10';
            const borderColor = feature.color === 'blue' ? 'border-blue-500/20' : 'border-cyan-500/20';

            return (
              <div
                key={index}
                className={`group p-8 bg-white/5 backdrop-blur-sm border ${borderColor} rounded-2xl transition-all duration-300 hover:bg-white/10 ${glowClass}`}
              >
                <div className={`w-14 h-14 ${bgColor} rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className={`w-7 h-7 ${iconColor}`} />
                </div>

                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
