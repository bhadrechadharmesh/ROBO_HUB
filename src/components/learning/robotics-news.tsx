'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Newspaper, ExternalLink, Calendar, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface NewsItem {
  title: string
  source: string
  date: string
  category: 'Industry' | 'Research' | 'AI' | 'Sensors' | 'Education'
  summary: string
}

const newsItems: NewsItem[] = [
  {
    title: 'Boston Dynamics Unveils Next-Gen Atlas with Enhanced Dexterity',
    source: 'IEEE Spectrum',
    date: 'Mar 1, 2026',
    category: 'Industry',
    summary: 'The new Atlas robot features improved grasping capabilities and real-time terrain adaptation, marking a significant leap in humanoid robotics for industrial applications.',
  },
  {
    title: 'Soft Robotics Grippers Achieve Human-Level Sensitivity',
    source: 'Nature Robotics',
    date: 'Feb 28, 2026',
    category: 'Research',
    summary: 'Researchers demonstrate soft pneumatic grippers with integrated tactile sensors that can handle fragile objects like eggs and glassware with unprecedented precision.',
  },
  {
    title: 'Transformer Models Enable Zero-Shot Robot Task Planning',
    source: 'ArXiv',
    date: 'Feb 25, 2026',
    category: 'AI',
    summary: 'A new architecture combines large language models with motion planners, allowing robots to interpret natural language instructions and execute complex multi-step tasks.',
  },
  {
    title: 'MEMS LiDAR-on-Chip Reduces Autonomous Navigation Costs by 80%',
    source: 'TechCrunch',
    date: 'Feb 22, 2026',
    category: 'Sensors',
    summary: 'A silicon photonics startup ships the first commercial MEMS LiDAR chip, enabling affordable 3D perception for mobile robots and autonomous vehicles.',
  },
  {
    title: 'MIT Launches Open-Source Robotics Curriculum for Undergrads',
    source: 'MIT News',
    date: 'Feb 20, 2026',
    category: 'Education',
    summary: 'A new freely available course covers kinematics, control, and ROS2 programming with simulation labs, aiming to democratize robotics education worldwide.',
  },
  {
    title: 'Collaborative Robots Now Handle 40% of Small-Batch Assembly',
    source: 'Robotics Business Review',
    date: 'Feb 18, 2026',
    category: 'Industry',
    summary: 'Cobots equipped with force-torque sensors and vision are increasingly adopted in SMEs for flexible small-batch production, reducing setup time from days to hours.',
  },
]

const categoryColors: Record<NewsItem['category'], { bg: string; text: string; border: string; accent: string }> = {
  'Industry': {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-500/20',
    accent: 'from-emerald-500 to-teal-500',
  },
  'Research': {
    bg: 'bg-violet-500/10',
    text: 'text-violet-700 dark:text-violet-300',
    border: 'border-violet-500/20',
    accent: 'from-violet-500 to-purple-500',
  },
  'AI': {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-700 dark:text-cyan-300',
    border: 'border-cyan-500/20',
    accent: 'from-cyan-500 to-blue-500',
  },
  'Sensors': {
    bg: 'bg-amber-500/10',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-500/20',
    accent: 'from-amber-500 to-orange-500',
  },
  'Education': {
    bg: 'bg-rose-500/10',
    text: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-500/20',
    accent: 'from-rose-500 to-pink-500',
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export function RoboticsNewsFeed() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
            <Newspaper className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Robotics News Feed</h2>
            <p className="text-xs text-muted-foreground">Curated stories from automation &amp; robotics</p>
          </div>
        </div>

        {/* News Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-30px' }}
        >
          {newsItems.map((item, index) => {
            const colors = categoryColors[item.category]
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="group h-full border-border/50 hover:border-border transition-all duration-300 hover:shadow-lg overflow-hidden relative">
                  {/* Category-colored top accent bar */}
                  <div className={`h-1 w-full bg-gradient-to-r ${colors.accent} opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />
                  <CardContent className="p-5">
                    {/* Category badge + date */}
                    <div className="flex items-center justify-between mb-3">
                      <Badge
                        variant="outline"
                        className={`text-[10px] font-semibold ${colors.bg} ${colors.text} ${colors.border}`}
                      >
                        {item.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{item.date}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm font-semibold leading-snug mb-2 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                      {item.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-3">
                      {item.summary}
                    </p>

                    {/* Source + Read more */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-medium text-muted-foreground/70">
                        {item.source}
                      </span>
                      <a
                        href="#"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:text-primary/80 transition-colors group/link"
                      >
                        Read more
                        <ArrowRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* View all button */}
        <div className="flex justify-center mt-6">
          <Button
            variant="outline"
            size="sm"
            className="gap-2 text-xs rounded-lg border-dashed"
            asChild
          >
            <a href="#">
              <ExternalLink className="h-3.5 w-3.5" />
              View All Stories
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
