import {Component} from 'react'
import Loader from 'react-loader-spinner'

import Cookies from 'js-cookie'

import contextComponent from '../../contexts/contextComponent'

import Header from '../Header'
import SideBar from '../SideBar'
import TrendingVideoItem from '../TrendingVideoItem'

import {
  Container,
  RowContainer,
  ColumnContainer,
  UnorderedList,
  RowImgContainer,
  FireImg,
  RowStyleContainer,
  H1,
  Heading,
  FailureImg,
  FailurePara,
  ImageCont,
  RetryButton,
  LoaderCont,
} from './styledComponents'

class Trending extends Component {
  state = {trendingVideos: [], isLoading: true, isFailed: false}

  componentDidMount() {
    this.fetchAllVideosApi()
  }

  fetchAllVideosApi = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(
      'https://apis.ccbp.in/videos/trending',
      options,
    )
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      const camelCased = data.videos.map(eachItem => ({
        id: eachItem.id,
        title: eachItem.title,
        thumbnailUrl: eachItem.thumbnail_url,
        channel: eachItem.channel,
        viewCount: eachItem.view_count,
        publishedAt: eachItem.published_at,
      }))
      this.setState({
        trendingVideos: camelCased,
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
    const {trendingVideos, isLoading, isFailed} = this.state
    console.log(trendingVideos)
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark} = value
          const renderSuccessView = () =>
            trendingVideos.map(eachItem => (
              <TrendingVideoItem key={eachItem.id} eachItem={eachItem} />
            ))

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
            renderView = renderSuccessView()
          }
          return (
            <Container
              bgColor={isDark ? '#0f0f0f' : '#f9f9f9'}
              data-testid="trending"
            >
              <Header />
              <RowContainer>
                <SideBar />
                <ColumnContainer>
                  <RowStyleContainer bgColor={isDark ? '#000000' : '#cccccc'}>
                    <RowImgContainer>
                      <FireImg />
                    </RowImgContainer>
                    <H1 txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>Trending</H1>
                  </RowStyleContainer>
                  <UnorderedList bgColor={isDark ? '#000000' : '#ebebeb'}>
                    {renderView}
                  </UnorderedList>
                </ColumnContainer>
              </RowContainer>
            </Container>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default Trending
