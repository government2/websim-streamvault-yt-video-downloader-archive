// Extended API utility for metadata and link parsing
export const parseYoutubeUrl = (url) => {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[7].length === 11) ? match[7] : false;
};

export const fetchMetadata = async (videoId) => {
  try {
    const response = await fetch(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${videoId}`);
    if (!response.ok) throw new Error("Metadata request failed");
    return await response.json();
  } catch (error) {
    console.error("Metadata fetch error:", error);
    return {
      title: "Unknown Title",
      author_name: "Unknown Creator"
    };
  }
};

/**
 * Attempts to get a high-quality download link via the Cobalt API
 * Cobalt is an open-source, privacy-respecting media downloader API.
 */
export const getDownloadLink = async (url) => {
  try {
    const response = await fetch("https://api.cobalt.tools/api/json", {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        url: url,
        vQuality: "720",
        filenameStyle: "pretty"
      })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.text || "Download service currently unavailable");
    }

    const data = await response.json();
    
    // Cobalt returns status 'stream' or 'redirect' for valid links
    if (data.status === 'stream' || data.status === 'redirect') {
      return data.url;
    } else if (data.status === 'error') {
      throw new Error(data.text || "Conversion error");
    }
    
    throw new Error("Unexpected response from downloader service");
  } catch (error) {
    console.error("getDownloadLink error:", error);
    throw error;
  }
};