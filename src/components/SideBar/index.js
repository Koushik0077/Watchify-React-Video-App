import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import contextComponent from '../../contexts/contextComponent'

import {
  Container,
  RowContainer,
  HomeImg,
  Para,
  FireImg,
  GamingImg,
  PlayListImg,
  Container2,
  Container3,
  Para2,
  LogoContainer,
  LogoImg,
  MRowContainer,
  NavLink,
} from './styledComponents'

class SideBar extends Component {
  render() {
    const {location} = this.props
    const path = location.pathname
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark} = value
          return (
            <Container bgColor={isDark ? '#272727' : '#f9f9f9'}>
              <Container2>
                <MRowContainer addColor={path === '/' ? '#cccccc' : ''}>
                  <NavLink to="/">
                    <RowContainer>
                      <HomeImg addColor={path === '/' ? '#ff0b37' : ''} />
                      <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                        Home
                      </Para>
                    </RowContainer>
                  </NavLink>
                </MRowContainer>
                <MRowContainer addColor={path === '/trending' ? '#cccccc' : ''}>
                  <NavLink to="/trending">
                    <RowContainer>
                      <FireImg
                        addColor={path === '/trending' ? '#ff0b37' : ''}
                      />
                      <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                        Trending
                      </Para>
                    </RowContainer>
                  </NavLink>
                </MRowContainer>
                <MRowContainer addColor={path === '/gaming' ? '#cccccc' : ''}>
                  <NavLink to="/gaming">
                    <RowContainer>
                      <GamingImg
                        addColor={path === '/gaming' ? '#ff0b37' : ''}
                      />
                      <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                        Gaming
                      </Para>
                    </RowContainer>
                  </NavLink>
                </MRowContainer>
                <MRowContainer
                  addColor={path === '/saved-videos' ? '#cccccc' : ''}
                >
                  <NavLink to="/saved-videos">
                    <RowContainer>
                      <PlayListImg
                        addColor={path === '/saved-videos' ? '#ff0b37' : ''}
                      />
                      <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                        Saved videos
                      </Para>
                    </RowContainer>
                  </NavLink>
                </MRowContainer>
              </Container2>
              <Container3>
                <Para2 txtColor={isDark ? '#f9f9f9' : '#181818'}>
                  CONTACT US
                </Para2>
                <LogoContainer>
                  <LogoImg
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                    alt="facebook logo"
                  />
                  <LogoImg
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                    alt="twitter logo"
                  />
                  <LogoImg
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                    alt="linked in logo"
                  />
                </LogoContainer>
                <Para2 txtColor={isDark ? '#f9f9f9' : '#181818'}>
                  Enjoy! Now to see your channels and recommendations!
                </Para2>
              </Container3>
            </Container>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default withRouter(SideBar)
