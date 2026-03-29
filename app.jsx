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
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { parseYoutubeUrl, fetchMetadata } from "./api.js";
import { StorageManager } from "./store.js";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const App = () => {
  const [url, setUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [archive, setArchive] = useState([]);
  const [activeTab, setActiveTab] = useState("download");
  const [currentVideo, setCurrentVideo] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [status, setStatus] = useState(null);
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
      for (let i = 0; i <= 100; i += 10) {
        setDownloadProgress(i);
        await new Promise((r) => setTimeout(r, 150 + Math.random() * 100));
      }
      const newEntry = {
        ...videoInfo,
        downloadedAt: (/* @__PURE__ */ new Date()).toISOString(),
        format: "MP4",
        size: (Math.random() * 50 + 10).toFixed(1) + " MB"
      };
      setArchive([newEntry, ...archive]);
      setStatus({ type: "success", message: "Video added to archive successfully!" });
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
  return /* @__PURE__ */ jsxDEV("div", { className: "min-h-screen flex flex-col max-w-4xl mx-auto p-4 md:p-8", children: [
    /* @__PURE__ */ jsxDEV("header", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-red-600 p-2 rounded-xl shadow-lg shadow-red-900/20", children: /* @__PURE__ */ jsxDEV(Youtube, { size: 28, className: "text-white" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 113,
          columnNumber: 13
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 112,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV("h1", { className: "text-xl font-bold tracking-tight", children: [
          "Stream",
          /* @__PURE__ */ jsxDEV("span", { className: "text-red-500", children: "Vault" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 115,
            columnNumber: 66
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 115,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 111,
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
                lineNumber: 125,
                columnNumber: 13
              }),
              " Downloader"
            ]
          },
          void 0,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 118,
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
                lineNumber: 134,
                columnNumber: 13
              }),
              " Vault"
            ]
          },
          void 0,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 127,
            columnNumber: 11
          }
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 117,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 110,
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
              lineNumber: 151,
              columnNumber: 19
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 150,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-lg font-semibold mb-1", children: "Secure Extraction" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 154,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 text-sm mb-6", children: "Enter any YouTube URL to archive high-quality media." }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 155,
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
                    lineNumber: 159,
                    columnNumber: 21
                  }
                ),
                /* @__PURE__ */ jsxDEV(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 text-slate-500", size: 18 }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 166,
                  columnNumber: 21
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 158,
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
                      lineNumber: 176,
                      columnNumber: 25
                    }),
                    "Decrypting Stream..."
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 175,
                    columnNumber: 23
                  }) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                    /* @__PURE__ */ jsxDEV(Download, { size: 18 }, void 0, false, {
                      fileName: "<stdin>",
                      lineNumber: 181,
                      columnNumber: 25
                    }),
                    "Fetch Content"
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 180,
                    columnNumber: 23
                  })
                },
                void 0,
                false,
                {
                  fileName: "<stdin>",
                  lineNumber: 169,
                  columnNumber: 19
                }
              )
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 157,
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
                    lineNumber: 199,
                    columnNumber: 52
                  }) : /* @__PURE__ */ jsxDEV(AlertCircle, { size: 18 }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 199,
                    columnNumber: 81
                  }),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-medium", children: status.message }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 200,
                    columnNumber: 23
                  })
                ]
              },
              void 0,
              true,
              {
                fileName: "<stdin>",
                lineNumber: 190,
                columnNumber: 21
              }
            ) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 188,
              columnNumber: 17
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 149,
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
                lineNumber: 209,
                columnNumber: 21
              }
            ),
            /* @__PURE__ */ jsxDEV("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-medium line-clamp-1", children: currentVideo.title }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 216,
                columnNumber: 23
              }),
              /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-500 mb-2", children: currentVideo.author }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 217,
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
                  lineNumber: 219,
                  columnNumber: 25
                }
              ) }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 218,
                columnNumber: 23
              }),
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between mt-1.5", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-600 font-mono tracking-wider uppercase", children: "Processing Bits" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 226,
                  columnNumber: 25
                }),
                /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-red-400", children: [
                  downloadProgress,
                  "%"
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 227,
                  columnNumber: 25
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 225,
                columnNumber: 23
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 215,
              columnNumber: 21
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 208,
            columnNumber: 19
          }) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 207,
            columnNumber: 17
          }),
          /* @__PURE__ */ jsxDEV("section", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50", children: [
              /* @__PURE__ */ jsxDEV(FileVideo, { size: 18, className: "text-blue-400 mb-2" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 236,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("h4", { className: "font-semibold text-xs text-slate-300", children: "HQ MP4" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 237,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-500 mt-1", children: "Lossless video container conversion." }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 238,
                columnNumber: 19
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 235,
              columnNumber: 17
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50", children: [
              /* @__PURE__ */ jsxDEV(Music, { size: 18, className: "text-purple-400 mb-2" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 241,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("h4", { className: "font-semibold text-xs text-slate-300", children: "Studio Audio" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 242,
                columnNumber: 19
              }),
              /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-500 mt-1", children: "High bitrate audio extraction." }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 243,
                columnNumber: 19
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 240,
              columnNumber: 17
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 234,
            columnNumber: 15
          })
        ]
      },
      "download",
      true,
      {
        fileName: "<stdin>",
        lineNumber: 142,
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
                lineNumber: 256,
                columnNumber: 66
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 256,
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
                    lineNumber: 262,
                    columnNumber: 21
                  }),
                  " Clear Vault"
                ]
              },
              void 0,
              true,
              {
                fileName: "<stdin>",
                lineNumber: 258,
                columnNumber: 19
              }
            )
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 255,
            columnNumber: 15
          }),
          archive.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-slate-700/50", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-800 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxDEV(History, { className: "text-slate-600", size: 24 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 270,
              columnNumber: 21
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 269,
              columnNumber: 19
            }),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-medium text-slate-400", children: "Vault Empty" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 272,
              columnNumber: 19
            }),
            /* @__PURE__ */ jsxDEV("p", { className: "text-slate-600 text-xs mt-1", children: "Downloads will appear here for playback." }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 273,
              columnNumber: 19
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 268,
            columnNumber: 17
          }) : /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 gap-3", children: archive.map((video) => /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              layout: true,
              initial: { opacity: 0, scale: 0.98 },
              animate: { opacity: 1, scale: 1 },
              className: "glass p-3 rounded-2xl hover:bg-slate-800/60 transition-colors group relative",
              children: /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "relative w-28 md:w-40 aspect-video flex-shrink-0 rounded-xl overflow-hidden bg-slate-900 border border-white/5", children: [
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
                      lineNumber: 287,
                      columnNumber: 27
                    }
                  ),
                  /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity cursor-pointer", children: /* @__PURE__ */ jsxDEV(Play, { className: "text-white fill-white", size: 24 }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 294,
                    columnNumber: 29
                  }) }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 293,
                    columnNumber: 27
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 286,
                  columnNumber: 25
                }),
                /* @__PURE__ */ jsxDEV("div", { className: "flex-1 flex flex-col justify-between py-0.5 min-w-0", children: [
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-semibold text-slate-100 leading-tight line-clamp-2 pr-6", children: video.title }, void 0, false, {
                      fileName: "<stdin>",
                      lineNumber: 299,
                      columnNumber: 29
                    }),
                    /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-500 mt-1 flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "truncate max-w-[120px]", children: video.author }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 301,
                        columnNumber: 31
                      }),
                      /* @__PURE__ */ jsxDEV("span", { className: "w-1 h-1 rounded-full bg-slate-700" }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 302,
                        columnNumber: 31
                      }),
                      /* @__PURE__ */ jsxDEV("span", { children: video.size }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 303,
                        columnNumber: 31
                      })
                    ] }, void 0, true, {
                      fileName: "<stdin>",
                      lineNumber: 300,
                      columnNumber: 29
                    })
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 298,
                    columnNumber: 27
                  }),
                  /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between mt-2", children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-bold tracking-tighter uppercase px-1.5 py-0.5 rounded bg-slate-700/50 text-slate-400 border border-white/5", children: video.format }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 308,
                        columnNumber: 31
                      }),
                      /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] text-slate-600", children: new Date(video.downloadedAt).toLocaleDateString() }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 311,
                        columnNumber: 31
                      })
                    ] }, void 0, true, {
                      fileName: "<stdin>",
                      lineNumber: 307,
                      columnNumber: 29
                    }),
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxDEV("a", { href: video.url, target: "_blank", rel: "noopener noreferrer", title: "View Source", className: "p-1.5 text-slate-500 hover:text-white hover:bg-slate-700 rounded-lg transition-all", children: /* @__PURE__ */ jsxDEV(ExternalLink, { size: 14 }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 317,
                        columnNumber: 33
                      }) }, void 0, false, {
                        fileName: "<stdin>",
                        lineNumber: 316,
                        columnNumber: 31
                      }),
                      /* @__PURE__ */ jsxDEV(
                        "button",
                        {
                          onClick: () => removeVideo(video.id),
                          title: "Remove from Vault",
                          className: "p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all",
                          children: /* @__PURE__ */ jsxDEV(Trash2, { size: 14 }, void 0, false, {
                            fileName: "<stdin>",
                            lineNumber: 324,
                            columnNumber: 33
                          })
                        },
                        void 0,
                        false,
                        {
                          fileName: "<stdin>",
                          lineNumber: 319,
                          columnNumber: 31
                        }
                      )
                    ] }, void 0, true, {
                      fileName: "<stdin>",
                      lineNumber: 315,
                      columnNumber: 29
                    })
                  ] }, void 0, true, {
                    fileName: "<stdin>",
                    lineNumber: 306,
                    columnNumber: 27
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 297,
                  columnNumber: 25
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 285,
                columnNumber: 23
              })
            },
            video.id + video.downloadedAt,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 278,
              columnNumber: 21
            }
          )) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 276,
            columnNumber: 17
          })
        ]
      },
      "archive",
      true,
      {
        fileName: "<stdin>",
        lineNumber: 248,
        columnNumber: 13
      }
    ) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 140,
      columnNumber: 9
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 139,
      columnNumber: 7
    }),
    /* @__PURE__ */ jsxDEV("footer", { className: "mt-auto pt-12 pb-8 text-center", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 341,
          columnNumber: 12
        }),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase", children: "System Active \u2022 V2.4.1" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 342,
          columnNumber: 12
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 340,
        columnNumber: 9
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "flex justify-center gap-6 mt-4 text-slate-600", children: [
        /* @__PURE__ */ jsxDEV(Settings, { size: 14, className: "cursor-pointer hover:text-slate-400 transition-colors" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 345,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV(Music, { size: 14, className: "cursor-pointer hover:text-slate-400 transition-colors" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 346,
          columnNumber: 11
        }),
        /* @__PURE__ */ jsxDEV(FileVideo, { size: 14, className: "cursor-pointer hover:text-slate-400 transition-colors" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 347,
          columnNumber: 11
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 344,
        columnNumber: 9
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 339,
      columnNumber: 7
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 109,
    columnNumber: 5
  });
};
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 355,
  columnNumber: 13
}));
