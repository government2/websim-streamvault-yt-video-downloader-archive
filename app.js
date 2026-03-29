import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Download, 
  History, 
  Settings, 
  Search, 
  Play, 
  Trash2, 
  ExternalLink, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Youtube,
  FileVideo,
  Music,
  MoreVertical,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Simulated API Service
const VideoService = {
  extractId: (url) => {
    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  },

  getVideoInfo: async (url) => {
    const id = VideoService.extractId(url);
    if (!id) throw new Error("Invalid YouTube URL");

    // Using Noembed as a public CORS-friendly proxy for YT metadata
    try {
      const response = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(url)}`);
      const data = await response.json();
      
      if (data.error) throw new Error("Video not found");

      return {
        id,
        title: data.title || "Untitled Video",
        author: data.author_name || "Unknown Creator",
        thumbnail: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
        duration: "N/A", // Oembed doesn't provide duration easily
        url: url
      };
    } catch (e) {
      // Fallback
      return {
        id,
        title: "Youtube Video " + id,
        author: "Creator",
        thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
        duration: "00:00",
        url: url
      };
    }
  }
};

const App = () => {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [archive, setArchive] = useState([]);
  const [activeTab, setActiveTab] = useState('download'); // 'download' | 'archive'
  const [currentVideo, setCurrentVideo] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: '' }

  // Audio for success
  const successAudio = useRef(new Audio('asset_download_success.mp3'));

  useEffect(() => {
    const saved = localStorage.getItem('streamvault_archive');
    if (saved) setArchive(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('streamvault_archive', JSON.stringify(archive));
  }, [archive]);

  const handleDownload = async (e) => {
    e.preventDefault();
    if (!url) return;

    setIsProcessing(true);
    setStatus(null);
    setDownloadProgress(0);

    try {
      const videoInfo = await VideoService.getVideoInfo(url);
      setCurrentVideo(videoInfo);

      // Simulate download steps
      for (let i = 0; i <= 100; i += 5) {
        setDownloadProgress(i);
        await new Promise(r => setTimeout(r, 100 + Math.random() * 200));
      }

      const newEntry = {
        ...videoInfo,
        downloadedAt: new Date().toISOString(),
        format: 'MP4',
        size: (Math.random() * 50 + 10).toFixed(1) + ' MB'
      };

      setArchive([newEntry, ...archive]);
      setStatus({ type: 'success', message: 'Video added to archive successfully!' });
      successAudio.current.play().catch(() => {});
      setUrl('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Failed to process video' });
    } finally {
      setIsProcessing(false);
    }
  };

  const removeVideo = (id) => {
    setArchive(archive.filter(v => v.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col max-w-4xl mx-auto p-4 md:p-8">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-red-600 p-2 rounded-xl shadow-lg shadow-red-900/20">
            <Youtube size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Stream<span className="text-red-500">Vault</span></h1>
        </div>
        <nav className="flex bg-slate-800/50 p-1 rounded-full border border-slate-700">
          <button 
            onClick={() => setActiveTab('download')}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2",
              activeTab === 'download' ? "bg-red-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            )}
          >
            <Download size={16} /> Downloader
          </button>
          <button 
            onClick={() => setActiveTab('archive')}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-2",
              activeTab === 'archive' ? "bg-red-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            )}
          >
            <History size={16} /> Archive
          </button>
        </nav>
      </header>

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'download' ? (
            <motion.div 
              key="download"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <section className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Download size={120} />
                </div>
                
                <h2 className="text-xl font-semibold mb-2">Download New Content</h2>
                <p className="text-slate-400 text-sm mb-6">Paste a YouTube link to start the extraction process.</p>

                <form onSubmit={handleDownload} className="space-y-4">
                  <div className="relative">
                    <input 
                      type="text" 
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-2xl px-5 py-4 pl-12 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-slate-200"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button 
                      type="submit"
                      disabled={isProcessing || !url}
                      className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-red-900/20 flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="animate-spin" size={20} />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Download size={20} />
                          Extract & Download
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <AnimatePresence>
                  {status && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className={cn(
                        "mt-4 p-4 rounded-xl flex items-center gap-3 border",
                        status.type === 'success' ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"
                      )}
                    >
                      {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                      <span className="text-sm font-medium">{status.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {isProcessing && currentVideo && (
                <section className="glass p-6 rounded-3xl border border-white/5 animate-pulse">
                  <div className="flex gap-4">
                    <img 
                      src={currentVideo.thumbnail} 
                      className="w-32 h-20 object-cover rounded-lg bg-slate-800"
                      alt="Thumbnail"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium line-clamp-1">{currentVideo.title}</h3>
                      <p className="text-sm text-slate-400 mb-2">{currentVideo.author}</p>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          className="bg-red-600 h-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${downloadProgress}%` }}
                        />
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-xs text-slate-500">Downloading raw format...</span>
                        <span className="text-xs font-mono text-red-400">{downloadProgress}%</span>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-300">Quick Tips</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50">
                    <FileVideo size={20} className="text-blue-400 mb-2" />
                    <h4 className="font-medium text-sm">Full HD MP4</h4>
                    <p className="text-xs text-slate-500">Download videos in 1080p high definition by default when available.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50">
                    <Music size={20} className="text-purple-400 mb-2" />
                    <h4 className="font-medium text-sm">Audio Archive</h4>
                    <p className="text-xs text-slate-500">Switch to Audio mode in settings to save only the high-quality MP3.</p>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div 
              key="archive"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4 pb-12"
            >
              <div className="flex items-center justify-between mb-4 px-2">
                <h2 className="text-xl font-semibold">Your Vault ({archive.length})</h2>
                {archive.length > 0 && (
                  <button 
                    onClick={() => { if(confirm('Clear all?')) setArchive([]); }}
                    className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1"
                  >
                    <Trash2 size={14} /> Clear Archive
                  </button>
                )}
              </div>

              {archive.length === 0 ? (
                <div className="text-center py-20 bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">
                  <div className="bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <History className="text-slate-600" size={32} />
                  </div>
                  <h3 className="text-lg font-medium text-slate-400">Archive is empty</h3>
                  <p className="text-slate-600 text-sm mt-1">Download your first video to see it here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {archive.map((video) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={video.id + video.downloadedAt}
                      className="glass p-4 rounded-2xl hover:bg-slate-800/60 transition-colors group relative overflow-hidden"
                    >
                      <div className="flex gap-4">
                        <div className="relative w-32 md:w-48 aspect-video flex-shrink-0 rounded-lg overflow-hidden bg-slate-900">
                          <img src={video.thumbnail} className="w-full h-full object-cover" alt={video.title} />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer">
                            <Play className="text-white fill-white" size={32} />
                          </div>
                        </div>
                        <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
                          <div>
                            <h3 className="font-semibold text-slate-100 leading-tight line-clamp-2 pr-8">{video.title}</h3>
                            <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                              <span className="truncate">{video.author}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                              <span>{video.size}</span>
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                                {video.format}
                              </span>
                              <span className="text-[10px] text-slate-600">
                                {new Date(video.downloadedAt).toLocaleDateString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <a href={video.url} target="_blank" rel="noopener noreferrer" className="p-1.5 text-slate-500 hover:text-white hover:bg-slate-700 rounded-lg transition-all">
                                <ExternalLink size={16} />
                              </a>
                              <button 
                                onClick={() => removeVideo(video.id)}
                                className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto pt-12 pb-8 text-center text-slate-600">
        <p className="text-xs font-medium tracking-wide">STREAMVAULT DESKTOP CLOUD ARCHIVE</p>
        <div className="flex justify-center gap-4 mt-2">
          <Settings size={14} className="cursor-pointer hover:text-slate-400" />
          <span className="text-slate-800">|</span>
          <span className="text-[10px]">V 2.4.1 STABLE</span>
        </div>
      </footer>
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);