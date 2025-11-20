import {Component} from 'react'
import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'
import contextComponent from '../../contexts/contextComponent'

import ViewVideo from '../ViewVideo'
import Header from '../Header'
import SideBar from '../SideBar'

import {
  Container,
  RowContainer,
  ColumnContainer,
  Heading,
  FailureImg,
  FailurePara,
  ImageCont,
  RetryButton,
  LoaderCont,
} from './styledComponents'

class VideoItemDetails extends Component {
  state = {videoDetails: {}, isLoading: true, isFailed: false}

  componentDidMount() {
    this.fetchAllVideosApi()
  }

  fetchAllVideosApi = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(`https://apis.ccbp.in/videos/${id}`, options)
    const data = await response.json()
    if (response.ok) {
      const camelCased = {
        id: data.video_details.id,
        title: data.video_details.title,
        videoUrl: data.video_details.video_url,
        thumbnailUrl: data.video_details.thumbnail_url,
        channelName: data.video_details.channel.name,
        channelProfile: data.video_details.channel.profile_image_url,
        channelSubCount: data.video_details.channel.subscriber_count,
        viewCount: data.video_details.view_count,
        publishedAt: data.video_details.published_at,
        description: data.video_details.description,
      }
      this.setState({
        videoDetails: camelCased,
        isLoading: false,
        isFailed: false,
      })
    } else {
      this.setState({isLoading: false, isFailed: true})
    }
  }

  renderLoading = () => (
    <LoaderCont className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#000000" height="50" width="50" />
    </LoaderCont>
  )

  render() {
    const {videoDetails, isLoading, isFailed} = this.state
    console.log(videoDetails)
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark} = value
          const renderFailureView = () => (
            <ImageCont>
              <FailureImg
                src={`https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-${
                  isDark ? 'dark' : 'light'
                }-theme-img.png`}
                alt="failure view"
              />
              <Heading txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                Oops! Something Went Wrong
              </Heading>
              <FailurePara txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                We are having some trouble to complete your request.
                <br />
                Please try again.
              </FailurePara>
              <RetryButton type="button" onClick={this.fetchAllVideosApi}>
                Retry
              </RetryButton>
            </ImageCont>
          )
          let renderView
          if (isLoading) {
            renderView = this.renderLoading()
          } else if (isFailed) {
            renderView = renderFailureView()
          } else {
            renderView = <ViewVideo videoDetails={videoDetails} />
          }
          return (
            <Container
              bgColor={isDark ? '#0f0f0f' : '#f9f9f9'}
              data-testid="videoItemDetails"
            >
              <Header />
              <RowContainer>
                <SideBar />
                <ColumnContainer bgColor={isDark ? '#0f0f0f' : '#f9f9f9'}>
                  {renderView}
                </ColumnContainer>
              </RowContainer>
            </Container>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default VideoItemDetails
