import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import {IoSearchOutline} from 'react-icons/io5'

import contextComponent from '../../contexts/contextComponent'

import Header from '../Header'
import SideBar from '../SideBar'
import HomePopup from '../HomePopup'
import VideoItem from '../VideoItem'

import {
  Container,
  RowContainer,
  ColumnContainer,
  Input,
  SearchButton,
  UnorderedList,
  ImageNoResults,
  ImageCont,
  Heading,
  Para,
  RetryButton,
  LoaderCont,
  FailureImg,
  FailurePara,
} from './styledComponents'

class Home extends Component {
  state = {
    tempSearch: '',
    searchInput: '',
    allVideos: [],
    isLoading: true,
    isFailed: false,
  }

  componentDidMount() {
    this.fetchAllVideosApi()
  }

  fetchAllVideosApi = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const {searchInput} = this.state
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(
      `https://apis.ccbp.in/videos/all?search=${searchInput}`,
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
      this.setState({allVideos: camelCased, isLoading: false, isFailed: false})
    } else {
      this.setState({isFailed: true, isLoading: false})
    }
  }

  updateSearch = event => {
    this.setState({tempSearch: event.target.value})
  }

  searchValue = () => {
    const {tempSearch} = this.state
    this.setState({searchInput: tempSearch}, this.fetchAllVideosApi)
  }

  renderLoading = () => (
    <LoaderCont className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#000000" height="50" width="50" />
    </LoaderCont>
  )

  render() {
    const {tempSearch, allVideos, isLoading, isFailed} = this.state
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark} = value
          const noResultsFound = () => (
            <ImageCont>
              <ImageNoResults
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                alt="no videos"
              />
              <Heading txtColor={isDark ? '#f9f9f9' : '#181818'}>
                No Search results found
              </Heading>
              <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                Try different key words or remove search filter
              </Para>
              <RetryButton type="button" onClick={this.fetchAllVideosApi}>
                Retry
              </RetryButton>
            </ImageCont>
          )

          const renderSuccessView = () =>
            allVideos.length === 0 ? (
              noResultsFound()
            ) : (
              <UnorderedList>
                {allVideos.map(eachItem => (
                  <VideoItem key={eachItem.id} eachItem={eachItem} />
                ))}
              </UnorderedList>
            )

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
              bgColor={isDark ? '#181818' : '#f9f9f9'}
              data-testid="home"
            >
              <Header />
              <RowContainer>
                <SideBar />
                <ColumnContainer>
                  <HomePopup />
                  <div>
                    <Input
                      type="search"
                      placeholder="Search"
                      onChange={this.updateSearch}
                      value={tempSearch}
                    />
                    <SearchButton
                      type="button"
                      data-testid="searchButton"
                      onClick={this.searchValue}
                    >
                      <IoSearchOutline />
                    </SearchButton>
                    {renderView}
                  </div>
                </ColumnContainer>
              </RowContainer>
            </Container>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default Home
