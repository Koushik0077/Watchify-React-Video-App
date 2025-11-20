import {Component} from 'react'

import {formatDistanceToNowStrict} from 'date-fns'
import contextComponent from '../../contexts/contextComponent'

import {
  ListItem,
  Image,
  Container,
  ProfileImage,
  ColumnContainer,
  Para,
  RowContainer,
  Year,
  LinkStyle,
} from './styledComponents'

class VideoItem extends Component {
  render() {
    const {eachItem} = this.props
    const yearsAgo = formatDistanceToNowStrict(new Date(eachItem.publishedAt), {
      addSuffix: true,
    })
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark} = value
          return (
            <ListItem key={eachItem.id}>
              <LinkStyle to={`/videos/${eachItem.id}`}>
                <Image src={eachItem.thumbnailUrl} alt="video thumbnail" />
                <Container>
                  <ProfileImage
                    src={eachItem.channel.profile_image_url}
                    alt="channel logo"
                  />
                  <ColumnContainer>
                    <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                      {eachItem.title}
                    </Para>
                    <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                      {eachItem.channel.name}
                    </Para>
                    <RowContainer>
                      <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                        {eachItem.viewCount} views
                      </Para>
                      <Year txtColor={isDark ? '#f9f9f9' : '#181818'}>
                        {yearsAgo}
                      </Year>
                    </RowContainer>
                  </ColumnContainer>
                </Container>
              </LinkStyle>
            </ListItem>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default VideoItem
