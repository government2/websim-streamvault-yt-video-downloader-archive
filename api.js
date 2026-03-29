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