import {Component} from 'react'
import {Route, Switch} from 'react-router-dom'

import contextComponent from './contexts/contextComponent'

import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import SavedVideos from './components/SavedVideos'
import VideoItemDetails from './components/VideoItemDetails'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'

import './App.css'

// Replace your code here
class App extends Component {
  state = {savedList: [], likedVideos: [], dislikedVideos: [], isDark: false}

  changeMode = () => {
    this.setState(prevState => ({isDark: !prevState.isDark}))
  }

  saveVideo = videoDetails => {
    this.setState(prevState => {
      const alreadySaved = prevState.savedList.some(
        each => each.id === videoDetails.id,
      )
      if (alreadySaved) {
        const removeSaved = prevState.savedList.filter(
          each => each.id !== videoDetails.id,
        )
        return {savedList: removeSaved}
      }
      return {
        savedList: [...prevState.savedList, videoDetails],
      }
    })
  }

  toggleLike = videoId => {
    this.setState(prevState => {
      const alreadyLiked = prevState.likedVideos.includes(videoId)
      const alreadyDisliked = prevState.dislikedVideos.includes(videoId)
      return {
        likedVideos: alreadyLiked
          ? prevState.likedVideos.filter(id => id !== videoId)
          : [...prevState.likedVideos, videoId],

        dislikedVideos: alreadyDisliked
          ? prevState.dislikedVideos.filter(id => id !== videoId)
          : prevState.dislikedVideos,
      }
    })
  }

  toggleDislike = videoId => {
    this.setState(prevState => {
      const alreadyLiked = prevState.likedVideos.includes(videoId)
      const alreadyDisliked = prevState.dislikedVideos.includes(videoId)
      return {
        dislikedVideos: alreadyDisliked
          ? prevState.dislikedVideos.filter(id => id !== videoId)
          : [...prevState.dislikedVideos, videoId],

        likedVideos: alreadyLiked
          ? prevState.likedVideos.filter(id => id !== videoId)
          : prevState.likedVideos,
      }
    })
  }

  isVideoSaved = videoId => {
    const {savedList} = this.state
    return savedList.some(each => each.id === videoId)
  }

  render() {
    const {savedList, likedVideos, dislikedVideos, isDark} = this.state
    return (
      <contextComponent.Provider
        value={{
          savedList,
          saveVideo: this.saveVideo,
          isVideoSaved: this.isVideoSaved,
          toggleLike: this.toggleLike,
          toggleDislike: this.toggleDislike,
          isVideoLiked: id => likedVideos.includes(id),
          isVideoDisliked: id => dislikedVideos.includes(id),
          isDark,
          changeMode: this.changeMode,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideos} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <Route component={NotFound} />
        </Switch>
      </contextComponent.Provider>
    )
  }
}

export default App
