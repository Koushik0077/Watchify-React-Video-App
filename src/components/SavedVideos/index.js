import {Component} from 'react'

import Header from '../Header'
import SideBar from '../SideBar'
import SaveVideoItem from '../SaveVideoItem'

import contextComponent from '../../contexts/contextComponent'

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
} from './styledComponents'

class SavedVideos extends Component {
  render() {
    return (
      <contextComponent.Consumer>
        {value => {
          const {savedList, isDark} = value
          const renderEmptyView = () => (
            <ImageCont>
              <FailureImg
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                alt="no saved videos"
              />
              <Heading txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                No saved videos found
              </Heading>
              <FailurePara txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                You can save your videos while watching them
              </FailurePara>
            </ImageCont>
          )
          return (
            <Container
              bgColor={isDark ? '#0f0f0f' : '#f9f9f9'}
              data-testid="savedVideos"
            >
              <Header />
              <RowContainer>
                <SideBar />
                <ColumnContainer>
                  <RowStyleContainer bgColor={isDark ? '#000000' : '#cccccc'}>
                    <RowImgContainer>
                      <FireImg />
                    </RowImgContainer>
                    <H1 txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                      Saved Videos
                    </H1>
                  </RowStyleContainer>
                  <UnorderedList bgColor={isDark ? '#000000' : '#ebebeb'}>
                    {savedList.length === 0
                      ? renderEmptyView()
                      : savedList.map(eachItem => (
                          <SaveVideoItem eachItem={eachItem} />
                        ))}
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
export default SavedVideos
