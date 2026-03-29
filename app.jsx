import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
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
  X,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { parseYoutubeUrl, fetchMetadata, getDownloadLink } from "./api.js";
import { StorageManager } from "./store.js";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return /* @__PURE__ */ jsxDEV("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm", children: /* @__PURE__ */ jsxDEV(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.9 },
      className: "glass w-full max-w-2xl rounded-3xl overflow-hidden relative",
      children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: onClose,
            className: "absolute top-4 right-4 p-2 bg-slate-900/50 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors z-10",
            children: /* @__PURE__ */ jsxDEV(X, { size: 20 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 46,
              columnNumber: 11
            })
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 42,
            columnNumber: 9
          }
        ),
        children
      ]
    },
    void 0,
    true,
    {
      fileName: "<stdin>",
      lineNumber: 36,
      columnNumber: 7
    }
  ) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 35,
    columnNumber: 5
  });
};
const App = () => {
  const [url, setUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [archive, setArchive] = useState([]);
  const [activeTab, setActiveTab] = useState("download");
  const [currentVideo, setCurrentVideo] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [status, setStatus] = useState(null);
  const [downloadingIds, setDownloadingIds] = useState(/* @__PURE__ */ new Set());
  const [previewVideo, setPreviewVideo] = useState(null);
  const successAudio = useRef(new Audio("asset_download_success.mp3"));
  useEffect(() => {
    setArchive(StorageManager.loadArchive());
  }, []);
  useEffect(() => {
    StorageManager.saveArchive(archive);
  }, [archive]);
  const handleDownload = async (e) => {
    e.preventDefault();
    if (!url) return;
    setIsProcessing(true);
    setStatus(null);
    setDownloadProgress(0);
    try {
      const videoId = parseYoutubeUrl(url);
      if (!videoId) throw new Error("Invalid YouTube URL");
      const data = await fetchMetadata(videoId);
      const videoInfo = {
        id: videoId,
        title: data.title || "Untitled Video",
        author: data.author_name || "Unknown Creator",
        thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        url
      };
      setCurrentVideo(videoInfo);
      for (let i = 0; i <= 100; i += 25) {
        setDownloadProgress(i);
        await new Promise((r) => setTimeout(r, 200));
      }
      const newEntry = {
        ...videoInfo,
        downloadedAt: (/* @__PURE__ */ new Date()).toISOString(),
        format: "MP4",
        size: "Auto"
      };
      setArchive([newEntry, ...archive]);
      setStatus({ type: "success", message: "Content indexed in vault. You can now download the MP4 or play it." });
      successAudio.current.play().catch(() => {
      });
      setUrl("");
      setTimeout(() => {
        if (status?.type === "success") setActiveTab("archive");
      }, 1500);
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Failed to process video" });
    } finally {
      setIsProcessing(false);
    }
  };
  const removeVideo = (id) => {
    setArchive(archive.filter((v) => v.id !== id));
  };
  const downloadVideoFile = async (video) => {
    if (downloadingIds.has(video.id)) return;
    setDownloadingIds((prev) => new Set(prev).add(video.id));
    try {
      const realDownloadUrl = await getDownloadLink(video.url);
      const a = document.createElement("a");
      a.href = realDownloadUrl;
      a.target = "_blank";
      a.download = `${video.title.replace(/[^a-z0-9]/gi, "_").toLowerCase()}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      successAudio.current.play().catch(() => {
      });
    } catch (err) {
      console.error("Real download failed:", err);
      alert("Failed to get high-quality stream: " + err.message + ". Please try again later.");
    } finally {
      setDownloadingIds((prev) => {
        const next = new Set(prev);
        next.delete(video.id);
        return next;
      });
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "min-h-screen flex flex-col max-w-4xl mx-auto p-4 md:p-8", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-red-600 p-2 rounded-xl shadow-lg shadow-red-900/20", children: /* @__PURE__ */ jsxDEV(Youtube, { size: 28, className: "text-white" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 168,
          columnNumber: 13
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 167,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("h1", { className: "text-xl font-bold tracking-tight", children: [
          "Stream",
          /* @__PURE__ */ jsxDEV("span", { className: "text-red-500", children: "Vault" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 170,
            columnNumber: 66
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 170,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 166,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("nav", { className: "flex bg-slate-800/50 p-1 rounded-full border border-slate-700", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("download"),
            className: cn(
              "px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2",
              activeTab === "download" ? "bg-red-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            ),
            children: [
              /* @__PURE__ */ jsxDEV(Download, { size: 14 }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 180,
                columnNumber: 13
              }),
              " Downloader"
            ]
          },
          void 0,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 173,
            columnNumber: 11
          }
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab("archive"),
            className: cn(
              "px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2",
              activeTab === "archive" ? "bg-red-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
            ),
            children: [
              /* @__PURE__ */ jsxDEV(History, { size: 14 }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 189,
                columnNumber: 13
              }),
              " Vault"
            ]
          },
          void 0,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 182,
            columnNumber: 11
          }
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 172,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 165,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("main", { className: "flex-1", children: /* @__PURE__ */ jsxDEV(AnimatePresence, { mode: "wait", children: activeTab === "download" ? /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 },
        className: "space-y-6",
        children: [
          /* @__PURE__ */ jsxDEV("section", { className: "glass p-6 md:p-8 rounded-3xl border border-white/5 relative overflow-hidden", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none", children: /* @__PURE__ */ jsxDEV(Download, { size: 120 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 206,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 205,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-lg font-semibold mb-1", children: "Secure Extraction" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 209,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-sm mb-6", children: "Fetch high-quality MP4 media directly to your archive." }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 210,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV("form", { onSubmit: handleDownload, className: "space-y-4", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "text",
                    value: url,
                    onChange: (e) => setUrl(e.target.value),
                    placeholder: "Paste YouTube link here...",
                    className: "w-full bg-slate-900/50 border border-slate-700 rounded-2xl px-5 py-4 pl-12 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-slate-200 placeholder:text-slate-600"
                  },
                  void 0,
                  false,
                  {
                    fileName: "<stdin>",
                    lineNumber: 214,
                    columnNumber: 21
                  }
                ),
                /* @__PURE__ */ jsxDEV(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 text-slate-500", size: 18 }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 221,
                  columnNumber: 21
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 213,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "submit",
                  disabled: isProcessing || !url,
                  className: "w-full bg-red-600 hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-red-900/20 flex items-center justify-center gap-2",
                  children: isProcessing ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                    /* @__PURE__ */ jsxDEV(Loader2, { className: "animate-spin", size: 18 }, void 0, false, {
                      fileName: "<stdin>",
                      lineNumber: 231,
                      columnNumber: 25
                    }),
                    "Syncing Metadata..."
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 230,
                    columnNumber: 23
                  }) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                    /* @__PURE__ */ jsxDEV(Download, { size: 18 }, void 0, false, {
                      fileName: "<stdin>",
                      lineNumber: 236,
                      columnNumber: 25
                    }),
                    "Fetch Content"
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 235,
                    columnNumber: 23
                  })
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 224,
                  columnNumber: 19
                }
              )
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 212,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV(AnimatePresence, { children: status && /* @__PURE__ */ jsxDEV(
              motion.div,
              {
                initial: { opacity: 0, height: 0 },
                animate: { opacity: 1, height: "auto" },
                exit: { opacity: 0, height: 0 },
                className: cn(
                  "mt-4 p-4 rounded-xl flex items-center gap-3 border",
                  status.type === "success" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"
                ),
                children: [
                  status.type === "success" ? /* @__PURE__ */ jsxDEV(CheckCircle2, { size: 18 }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 254,
                    columnNumber: 52
                  }) : /* @__PURE__ */ jsxDEV(AlertCircle, { size: 18 }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 254,
                    columnNumber: 81
                  }),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-medium", children: status.message }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 255,
                    columnNumber: 23
                  })
                ]
              },
              void 0,
              true,
              {
                fileName: "<stdin>",
                lineNumber: 245,
                columnNumber: 21
              }
            ) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 243,
              columnNumber: 17
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 204,
            columnNumber: 15
          }),
          isProcessing && currentVideo && /* @__PURE__ */ jsxDEV("section", { className: "glass p-5 rounded-2xl border border-white/5", children: /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4", children: [
            /* @__PURE__ */ jsxDEV(
              "img",
              {
                src: currentVideo.thumbnail,
                className: "w-24 h-16 object-cover rounded-lg bg-slate-800",
                alt: "Thumbnail",
                onError: (e) => {
                  e.target.src = "asset_thumbnail_placeholder.png";
                }
              },
              void 0,
              false,
              {
                fileName: "<stdin>",
                lineNumber: 264,
                columnNumber: 21
              }
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-medium line-clamp-1", children: currentVideo.title }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 271,
                columnNumber: 23
              }),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-500 mb-2", children: currentVideo.author }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 272,
                columnNumber: 23
              }),
              /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-slate-800 rounded-full h-1.5 overflow-hidden", children: /* @__PURE__ */ jsxDEV(
                motion.div,
                {
                  className: "bg-red-600 h-full",
                  initial: { width: 0 },
                  animate: { width: `${downloadProgress}%` }
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 274,
                  columnNumber: 25
                }
              ) }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 273,
                columnNumber: 23
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 270,
              columnNumber: 21
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 263,
            columnNumber: 19
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 262,
            columnNumber: 17
          }),
          /* @__PURE__ */ jsxDEV("section", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50", children: [
              /* @__PURE__ */ jsxDEV(FileVideo, { size: 18, className: "text-blue-400 mb-2" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 287,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("h4", { className: "font-semibold text-xs text-slate-300", children: "Efficient Linking" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 288,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-500 mt-1", children: "High-speed stream extraction via Cobalt API." }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 289,
                columnNumber: 19
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 286,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50", children: [
              /* @__PURE__ */ jsxDEV(Maximize2, { size: 18, className: "text-purple-400 mb-2" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 292,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("h4", { className: "font-semibold text-xs text-slate-300", children: "Instant Preview" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 293,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-500 mt-1", children: "Watch archived videos in 1080p directly." }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 294,
                columnNumber: 19
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 291,
              columnNumber: 17
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 285,
            columnNumber: 15
          })
        ]
      },
      "download",
      true,
      {
        fileName: "<stdin>",
        lineNumber: 197,
        columnNumber: 13
      }
    ) : /* @__PURE__ */ jsxDEV(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -10 },
        className: "space-y-4 pb-12",
        children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mb-4 px-2", children: [
            /* @__PURE__ */ jsxDEV("h2", { className: "text-lg font-bold", children: [
              "Stored Content ",
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-500 font-normal ml-1", children: [
                "(",
                archive.length,
                ")"
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 307,
                columnNumber: 66
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 307,
              columnNumber: 17
            }),
            archive.length > 0 && /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => {
                  if (confirm("Wipe all local records?")) setArchive([]);
                },
                className: "text-[10px] font-bold tracking-widest uppercase text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxDEV(Trash2, { size: 12 }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 313,
                    columnNumber: 21
                  }),
                  " Clear Vault"
                ]
              },
              void 0,
              true,
              {
                fileName: "<stdin>",
                lineNumber: 309,
                columnNumber: 19
              }
            )
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 306,
            columnNumber: 15
          }),
          archive.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-slate-700/50", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-800 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxDEV(History, { className: "text-slate-600", size: 24 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 321,
              columnNumber: 21
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 320,
              columnNumber: 19
            }),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-medium text-slate-400", children: "Vault Empty" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 323,
              columnNumber: 19
            }),
            /* @__PURE__ */ jsxDEV("p", { className: "text-slate-600 text-xs mt-1", children: "Fetch links to see them archived here." }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 324,
              columnNumber: 19
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 319,
            columnNumber: 17
          }) : /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 gap-3", children: archive.map((video) => /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              layout: true,
              initial: { opacity: 0, scale: 0.98 },
              animate: { opacity: 1, scale: 1 },
              className: "glass p-3 rounded-2xl hover:bg-slate-800/60 transition-colors group relative",
              children: /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsxDEV(
                  "div",
                  {
                    onClick: () => setPreviewVideo(video),
                    className: "relative w-28 md:w-40 aspect-video flex-shrink-0 rounded-xl overflow-hidden bg-slate-900 border border-white/5 cursor-pointer",
                    children: [
                      /* @__PURE__ */ jsxDEV(
                        "img",
                        {
                          src: video.thumbnail,
                          className: "w-full h-full object-cover",
                          alt: video.title,
                          onError: (e) => {
                            e.target.src = "asset_thumbnail_placeholder.png";
                          }
                        },
                        void 0,
                        false,
                        {
                          fileName: "<stdin>",
                          lineNumber: 341,
                          columnNumber: 27
                        }
                      ),
                      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity", children: /* @__PURE__ */ jsxDEV(Play, { className: "text-white fill-white", size: 24 }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 348,
                        columnNumber: 29
                      }) }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 347,
                        columnNumber: 27
                      })
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "<stdin>",
                    lineNumber: 337,
                    columnNumber: 25
                  }
                ),
                /* @__PURE__ */ jsxDEV("div", { className: "flex-1 flex flex-col justify-between py-0.5 min-w-0", children: [
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-semibold text-slate-100 leading-tight line-clamp-2 pr-6", children: video.title }, void 0, false, {
                      fileName: "<stdin>",
                      lineNumber: 353,
                      columnNumber: 29
                    }),
                    /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-500 mt-1 flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "truncate max-w-[120px]", children: video.author }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 355,
                        columnNumber: 31
                      }),
                      /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-1 rounded-full bg-slate-700" }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 356,
                        columnNumber: 31
                      }),
                      /* @__PURE__ */ jsxDEV("span", { children: "720p HD" }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 357,
                        columnNumber: 31
                      })
                    ] }, void 0, true, {
                      fileName: "<stdin>",
                      lineNumber: 354,
                      columnNumber: 29
                    })
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 352,
                    columnNumber: 27
                  }),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mt-2", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-bold tracking-tighter uppercase px-1.5 py-0.5 rounded bg-slate-700/50 text-slate-400 border border-white/5", children: video.format }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 362,
                        columnNumber: 31
                      }),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-slate-600", children: new Date(video.downloadedAt).toLocaleDateString() }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 365,
                        columnNumber: 31
                      })
                    ] }, void 0, true, {
                      fileName: "<stdin>",
                      lineNumber: 361,
                      columnNumber: 29
                    }),
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          onClick: () => downloadVideoFile(video),
                          disabled: downloadingIds.has(video.id),
                          title: "Download MP4",
                          className: cn(
                            "p-1.5 rounded-lg transition-all",
                            downloadingIds.has(video.id) ? "text-red-500 animate-pulse bg-red-500/10" : "text-slate-500 hover:text-green-400 hover:bg-green-400/10"
                          ),
                          children: downloadingIds.has(video.id) ? /* @__PURE__ */ jsxDEV(Loader2, { size: 14, className: "animate-spin" }, void 0, false, {
                            fileName: "<stdin>",
                            lineNumber: 382,
                            columnNumber: 35
                          }) : /* @__PURE__ */ jsxDEV(Download, { size: 14 }, void 0, false, {
                            fileName: "<stdin>",
                            lineNumber: 384,
                            columnNumber: 35
                          })
                        },
                        void 0,
                        false,
                        {
                          fileName: "<stdin>",
                          lineNumber: 370,
                          columnNumber: 31
                        }
                      ),
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          onClick: () => setPreviewVideo(video),
                          title: "Preview Video",
                          className: "p-1.5 text-slate-500 hover:text-white hover:bg-slate-700 rounded-lg transition-all",
                          children: /* @__PURE__ */ jsxDEV(Play, { size: 14 }, void 0, false, {
                            fileName: "<stdin>",
                            lineNumber: 392,
                            columnNumber: 33
                          })
                        },
                        void 0,
                        false,
                        {
                          fileName: "<stdin>",
                          lineNumber: 387,
                          columnNumber: 31
                        }
                      ),
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          onClick: () => removeVideo(video.id),
                          title: "Remove from Vault",
                          className: "p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all",
                          children: /* @__PURE__ */ jsxDEV(Trash2, { size: 14 }, void 0, false, {
                            fileName: "<stdin>",
                            lineNumber: 399,
                            columnNumber: 33
                          })
                        },
                        void 0,
                        false,
                        {
                          fileName: "<stdin>",
                          lineNumber: 394,
                          columnNumber: 31
                        }
                      )
                    ] }, void 0, true, {
                      fileName: "<stdin>",
                      lineNumber: 369,
                      columnNumber: 29
                    })
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 360,
                    columnNumber: 27
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 351,
                  columnNumber: 25
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 336,
                columnNumber: 23
              })
            },
            video.id + video.downloadedAt,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 329,
              columnNumber: 21
            }
          )) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 327,
            columnNumber: 17
          })
        ]
      },
      "archive",
      true,
      {
        fileName: "<stdin>",
        lineNumber: 299,
        columnNumber: 13
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 195,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 194,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV(Modal, { isOpen: !!previewVideo, onClose: () => setPreviewVideo(null), children: previewVideo && /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "aspect-video bg-black", children: /* @__PURE__ */ jsxDEV(
        "iframe",
        {
          src: `https://www.youtube-nocookie.com/embed/${previewVideo.id}?autoplay=1&rel=0`,
          className: "w-full h-full",
          frameBorder: "0",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
          allowFullScreen: true
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 418,
          columnNumber: 15
        }
      ) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 417,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "p-6", children: [
        /* @__PURE__ */ jsxDEV("h3", { className: "text-lg font-bold line-clamp-2 mb-1", children: previewVideo.title }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 427,
          columnNumber: 15
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-sm mb-4", children: previewVideo.author }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 428,
          columnNumber: 15
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => downloadVideoFile(previewVideo),
              disabled: downloadingIds.has(previewVideo.id),
              className: "flex-1 bg-red-600 hover:bg-red-500 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50",
              children: [
                downloadingIds.has(previewVideo.id) ? /* @__PURE__ */ jsxDEV(Loader2, { size: 18, className: "animate-spin" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 435,
                  columnNumber: 58
                }) : /* @__PURE__ */ jsxDEV(Download, { size: 18 }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 435,
                  columnNumber: 107
                }),
                "Download HQ MP4"
              ]
            },
            void 0,
            true,
            {
              fileName: "<stdin>",
              lineNumber: 430,
              columnNumber: 17
            }
          ),
          /* @__PURE__ */ jsxDEV(
            "a",
            {
              href: previewVideo.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "px-4 bg-slate-800 hover:bg-slate-700 rounded-xl flex items-center justify-center transition-all",
              children: /* @__PURE__ */ jsxDEV(ExternalLink, { size: 18 }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 444,
                columnNumber: 19
              })
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 438,
              columnNumber: 17
            }
          )
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 429,
          columnNumber: 15
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 426,
        columnNumber: 13
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 416,
      columnNumber: 11
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 414,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("footer", { className: "mt-auto pt-12 pb-8 text-center", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 454,
          columnNumber: 12
        }),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase", children: "Engine Optimized \u2022 V2.5.0" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 455,
          columnNumber: 12
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 453,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "flex justify-center gap-6 mt-4 text-slate-600", children: [
        /* @__PURE__ */ jsxDEV(Settings, { size: 14, className: "cursor-pointer hover:text-slate-400 transition-colors" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 458,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV(Music, { size: 14, className: "cursor-pointer hover:text-slate-400 transition-colors" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 459,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV(FileVideo, { size: 14, className: "cursor-pointer hover:text-slate-400 transition-colors" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 460,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 457,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 452,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 164,
    columnNumber: 5
  });
};
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 468,
  columnNumber: 13
}));
