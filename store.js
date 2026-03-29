// Local state store utility (optional layer for larger apps)
export const StorageManager = {
  saveArchive: (data) => {
    localStorage.setItem('streamvault_archive', JSON.stringify(data));
  },
  loadArchive: () => {
    const data = localStorage.getItem('streamvault_archive');
    return data ? JSON.parse(data) : [];
  },
  clear: () => {
    localStorage.removeItem('streamvault_archive');
  }
};