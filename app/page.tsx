'use client';

import { useState } from 'react';
import { Video, Calendar, Sparkles, Upload, Settings, BarChart3, Download, Play, Pause, Edit3, Share2, Clock, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoProject {
  id: string;
  title: string;
  status: 'draft' | 'processing' | 'ready' | 'scheduled' | 'published';
  thumbnail: string;
  duration: string;
  platform: string[];
  scheduledDate?: string;
  views?: number;
}

interface ContentTemplate {
  id: string;
  name: string;
  type: string;
  description: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'create' | 'schedule' | 'analytics'>('dashboard');
  const [projects, setProjects] = useState<VideoProject[]>([
    {
      id: '1',
      title: 'Product Launch Video',
      status: 'ready',
      thumbnail: '🎬',
      duration: '2:30',
      platform: ['YouTube', 'Instagram'],
      scheduledDate: '2026-02-10',
    },
    {
      id: '2',
      title: 'Tutorial Series - Ep 1',
      status: 'processing',
      thumbnail: '📚',
      duration: '10:45',
      platform: ['YouTube'],
    },
    {
      id: '3',
      title: 'Behind the Scenes',
      status: 'scheduled',
      thumbnail: '🎥',
      duration: '5:20',
      platform: ['YouTube', 'TikTok', 'Instagram'],
      scheduledDate: '2026-02-12',
      views: 1234,
    },
  ]);

  const [videoScript, setVideoScript] = useState('');
  const [videoStyle, setVideoStyle] = useState('professional');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['YouTube']);
  const [isGenerating, setIsGenerating] = useState(false);

  const templates: ContentTemplate[] = [
    { id: '1', name: 'Product Demo', type: 'video', description: 'Showcase product features with captions' },
    { id: '2', name: 'Tutorial', type: 'video', description: 'Step-by-step instructional content' },
    { id: '3', name: 'Social Story', type: 'short', description: 'Vertical format for stories/reels' },
    { id: '4', name: 'Promotional', type: 'video', description: 'Marketing and promotional content' },
    { id: '5', name: 'Behind the Scenes', type: 'video', description: 'BTS and company culture' },
    { id: '6', name: 'Quick Tips', type: 'short', description: '30-60 second quick tips' },
  ];

  const platforms = ['YouTube', 'Instagram', 'TikTok', 'Facebook', 'Twitter', 'LinkedIn'];

  const handleGenerateVideo = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newProject: VideoProject = {
        id: String(projects.length + 1),
        title: `AI Generated Video ${projects.length + 1}`,
        status: 'processing',
        thumbnail: '✨',
        duration: '3:45',
        platform: selectedPlatforms,
      };
      setProjects([newProject, ...projects]);
      setIsGenerating(false);
      setVideoScript('');
    }, 2000);
  };

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-500';
      case 'processing': return 'bg-yellow-500';
      case 'ready': return 'bg-green-500';
      case 'scheduled': return 'bg-blue-500';
      case 'published': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-blue-900/20">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-xl">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Social Media Automation Studio
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">AI-Powered Video Creation & Management</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Settings className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-2 rounded-2xl w-fit">
          {[
            { id: 'dashboard', icon: Video, label: 'Dashboard' },
            { id: 'create', icon: Sparkles, label: 'Create' },
            { id: 'schedule', icon: Calendar, label: 'Schedule' },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'Total Videos', value: '24', icon: Video, color: 'from-purple-500 to-purple-600' },
                  { label: 'Scheduled', value: '8', icon: Clock, color: 'from-blue-500 to-blue-600' },
                  { label: 'Total Views', value: '45.2K', icon: BarChart3, color: 'from-green-500 to-green-600' },
                  { label: 'Engagement', value: '12.8%', icon: Zap, color: 'from-orange-500 to-orange-600' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      </div>
                      <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-xl`}>
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Projects List */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Projects</h2>
                  <button
                    onClick={() => setActiveTab('create')}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    New Project
                  </button>
                </div>
                <div className="space-y-4">
                  {projects.map((project) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="text-4xl">{project.thumbnail}</div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">{project.title}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm text-gray-600 dark:text-gray-400">{project.duration}</span>
                          <div className="flex gap-1">
                            {project.platform.map((p) => (
                              <span key={p} className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded">
                                {p}
                              </span>
                            ))}
                          </div>
                          {project.scheduledDate && (
                            <span className="text-xs text-gray-600 dark:text-gray-400">
                              📅 {project.scheduledDate}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(project.status)}`}>
                          {project.status}
                        </span>
                        <div className="flex gap-2">
                          <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                            <Edit3 className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          </button>
                          <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                            <Share2 className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          </button>
                          <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                            <Download className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Templates */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Choose a Template</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {templates.map((template) => (
                    <button
                      key={template.id}
                      className="text-left p-4 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:shadow-lg transition-all border-2 border-transparent hover:border-purple-400"
                    >
                      <div className="text-2xl mb-2">🎬</div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{template.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{template.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Creator */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">AI Video Generator</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Video Script or Topic
                    </label>
                    <textarea
                      value={videoScript}
                      onChange={(e) => setVideoScript(e.target.value)}
                      placeholder="Describe your video content or paste your script here... AI will generate the video with visuals, transitions, and effects automatically."
                      className="w-full p-4 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none h-32"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Video Style
                    </label>
                    <select
                      value={videoStyle}
                      onChange={(e) => setVideoStyle(e.target.value)}
                      className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="professional">Professional</option>
                      <option value="casual">Casual</option>
                      <option value="cinematic">Cinematic</option>
                      <option value="energetic">Energetic</option>
                      <option value="minimal">Minimal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Target Platforms
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {platforms.map((platform) => (
                        <button
                          key={platform}
                          onClick={() => togglePlatform(platform)}
                          className={`px-4 py-2 rounded-lg transition-all ${
                            selectedPlatforms.includes(platform)
                              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          {platform}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateVideo}
                    disabled={!videoScript || isGenerating}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                        Generating Video...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-5 w-5" />
                        Generate Video with AI
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Upload Section */}
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Or Upload Your Own Content</h2>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-12 text-center hover:border-purple-400 transition-colors cursor-pointer">
                  <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Drag & drop your videos here or click to browse</p>
                  <p className="text-sm text-gray-500">Supports MP4, MOV, AVI (max 2GB)</p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'schedule' && (
            <motion.div
              key="schedule"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Content Calendar</h2>

                <div className="grid grid-cols-7 gap-4 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center font-semibold text-gray-700 dark:text-gray-300">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-4">
                  {Array.from({ length: 35 }, (_, i) => {
                    const day = i - 2;
                    const hasEvent = [8, 10, 12, 15, 20].includes(day);
                    return (
                      <div
                        key={i}
                        className={`aspect-square p-2 rounded-lg border ${
                          day < 1 || day > 28
                            ? 'bg-gray-50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-700'
                            : hasEvent
                            ? 'bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 border-purple-300 dark:border-purple-600 cursor-pointer hover:shadow-lg'
                            : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600'
                        } transition-all`}
                      >
                        {day >= 1 && day <= 28 && (
                          <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {day}
                            {hasEvent && <div className="mt-1 w-2 h-2 bg-purple-600 rounded-full mx-auto" />}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Scheduled Posts</h3>
                  <div className="space-y-3">
                    {projects
                      .filter((p) => p.status === 'scheduled')
                      .map((project) => (
                        <div
                          key={project.id}
                          className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl"
                        >
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{project.thumbnail}</div>
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">{project.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {project.scheduledDate} • {project.platform.join(', ')}
                              </p>
                            </div>
                          </div>
                          <button className="px-4 py-2 bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 rounded-lg hover:shadow-md transition-all">
                            Edit
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Performance Analytics</h2>

                <div className="h-64 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-center">
                    <BarChart3 className="h-16 w-16 mx-auto mb-4 text-purple-600" />
                    <p className="text-gray-600 dark:text-gray-400">Analytics Chart Visualization</p>
                    <p className="text-sm text-gray-500 mt-2">Views, Engagement & Growth Trends</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Top Performing Videos</h3>
                    <div className="space-y-3">
                      {projects.slice(0, 3).map((project, index) => (
                        <div key={project.id} className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900 dark:text-white text-sm">{project.title}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              {project.views || Math.floor(Math.random() * 10000)} views
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Platform Distribution</h3>
                    <div className="space-y-3">
                      {['YouTube', 'Instagram', 'TikTok'].map((platform, index) => (
                        <div key={platform}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-700 dark:text-gray-300">{platform}</span>
                            <span className="text-gray-600 dark:text-gray-400">{[45, 30, 25][index]}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                              style={{ width: `${[45, 30, 25][index]}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
