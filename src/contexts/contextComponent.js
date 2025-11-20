import React from 'react'

const contextComponent = React.createContext({
  savedList: [],
  saveVideo: () => {},
  isSaved: false,
  likedVideos: [],
  dislikedVideos: [],
  toggleLike: () => {},
  toggleDislike: () => {},
  isVideoLiked: () => {},
  isVideoDisliked: () => {},
  isDark: false,
  changeMode: () => {},
})
export default contextComponent
