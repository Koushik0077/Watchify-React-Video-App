import {Component} from 'react'
import contextComponent from '../../contexts/contextComponent'

import {
  ListItem,
  Image,
  ColumnContainer,
  Para,
  Title,
  LinkStyle,
} from './styledComponents'

class GameItem extends Component {
  render() {
    const {eachItem} = this.props
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark} = value
          return (
            <ListItem key={eachItem.id}>
              <LinkStyle to={`/videos/${eachItem.id}`}>
                <Image src={eachItem.thumbnailUrl} alt="video thumbnail" />
                <ColumnContainer>
                  <Title txtColor={isDark ? '#f9f9f9' : '#0f0f0f'}>
                    {eachItem.title}
                  </Title>
                  <Para txtColor={isDark ? '#f9f9f9' : '#00306e'}>
                    {eachItem.viewCount} Watching Worldwide
                  </Para>
                </ColumnContainer>
              </LinkStyle>
            </ListItem>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default GameItem
