import {Component} from 'react'

import {formatDistanceToNowStrict} from 'date-fns'
import contextComponent from '../../contexts/contextComponent'

import {
  ListItem,
  Image,
  ColumnContainer,
  Para,
  RowContainer,
  Year,
  Title,
  LinkStyle,
} from './styledComponents'

class TrendingVideoItem extends Component {
  render() {
    const {eachItem} = this.props
    console.log(eachItem.publishedAt)
    const yearsAgo = formatDistanceToNowStrict(new Date(eachItem.publishedAt), {
      addSuffix: true,
    })
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark} = value
          return (
            <li key={eachItem.id}>
              <LinkStyle to={`/videos/${eachItem.id}`}>
                <ListItem>
                  <Image src={eachItem.thumbnailUrl} alt="video thumbnail" />
                  <ColumnContainer>
                    <Title txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                      {eachItem.title}
                    </Title>
                    <Para>{eachItem.channel.name}</Para>
                    <RowContainer>
                      <Para>{eachItem.viewCount} views</Para>
                      <Year>{yearsAgo}</Year>
                    </RowContainer>
                  </ColumnContainer>
                </ListItem>
              </LinkStyle>
            </li>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default TrendingVideoItem
