import {Component} from 'react'
import ReactPlayer from 'react-player'

import {formatDistanceToNowStrict} from 'date-fns'

import contextComponent from '../../contexts/contextComponent'

import {
  Container,
  Title,
  SBRowContainer,
  Para,
  Reactions,
  Button,
  Span,
  NRowContainer,
  ProfileImage,
  ColumnContainer,
  Description,
  BiLikeImg,
  BiDislikeImg,
  SaveImg,
} from './styledComponents'

class ViewVideo extends Component {
  render() {
    const {videoDetails} = this.props
    let yearsAgo = ''
    if (videoDetails?.publishedAt) {
      const date = new Date(videoDetails.publishedAt)
      if (!Number.isNaN(date.getTime())) {
        yearsAgo = formatDistanceToNowStrict(date, {addSuffix: true})
      }
    }
    return (
      <contextComponent.Consumer>
        {value => {
          const {
            saveVideo,
            isVideoSaved,
            toggleLike,
            toggleDislike,
            isVideoLiked,
            isVideoDisliked,
            isDark,
          } = value
          const isLiked = isVideoLiked(videoDetails.id)
          const isUnliked = isVideoDisliked(videoDetails.id)
          const addLikeColor = isLiked ? '#2563eb' : '#64748b'
          const addUnlikeColor = isUnliked ? '#2563eb' : '#64748b'
          const addTextColor = isLiked ? '#2563eb' : '#64748b'
          const addUnTextColor = isUnliked ? '#2563eb' : '#64748b'
          const isSaved = isVideoSaved(videoDetails.id)
          const saveThisVideo = () => {
            saveVideo(videoDetails)
          }
          const toggleLikeVideo = () => {
            toggleLike(videoDetails.id)
          }
          const toggleDislikeVideo = () => {
            toggleDislike(videoDetails.id)
          }
          const addSaveImgColor = isSaved ? '#2563eb' : '#64748b'
          const addSaveColor = isSaved ? '#2563eb' : '#64748b'
          return (
            <Container bgColor={isDark ? '#0f0f0f' : '#f9f9f9'}>
              <ReactPlayer url={videoDetails.videoUrl} width="900px" controls />
              <Title txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                {videoDetails.title}
              </Title>
              <SBRowContainer>
                <Para txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                  {videoDetails.viewCount} views <Span>.</Span>
                  {yearsAgo}
                </Para>
                <NRowContainer>
                  <Button
                    onClick={toggleLikeVideo}
                    txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}
                  >
                    <NRowContainer>
                      <BiLikeImg addColor={addLikeColor} />
                      <Reactions type="button" addColor={addTextColor}>
                        Like
                      </Reactions>
                    </NRowContainer>
                  </Button>
                  <Button
                    onClick={toggleDislikeVideo}
                    txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}
                  >
                    <NRowContainer>
                      <BiDislikeImg addColor={addUnlikeColor} />
                      <Reactions type="button" addColor={addUnTextColor}>
                        Dislike
                      </Reactions>
                    </NRowContainer>
                  </Button>
                  <Button
                    onClick={saveThisVideo}
                    txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}
                  >
                    <NRowContainer>
                      <SaveImg addColor={addSaveImgColor} />
                      <Reactions
                        type="button"
                        addColor={addSaveColor}
                        txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}
                      >
                        {isSaved ? 'Saved' : 'Save'}
                      </Reactions>
                    </NRowContainer>
                  </Button>
                </NRowContainer>
              </SBRowContainer>
              <hr />
              <NRowContainer>
                <ProfileImage
                  src={videoDetails.channelProfile}
                  alt="channel logo"
                />
                <ColumnContainer>
                  <Title txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                    {videoDetails.channelName}
                  </Title>
                  <Para txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                    {videoDetails.channelSubCount} subscribers
                  </Para>
                </ColumnContainer>
              </NRowContainer>
              <Description txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                {videoDetails.description}
              </Description>
            </Container>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default ViewVideo
