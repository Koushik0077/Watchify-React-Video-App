import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'

import contextComponent from '../../contexts/contextComponent'

import {
  Container,
  Image,
  Container2,
  Button,
  Moon,
  Sun,
  RowContainer,
  Para,
  ColumnContainer,
  CancelButton,
  ConfirmButton,
  ButtonMode,
  NavHome,
} from './styledComponents'

class Header extends Component {
  logoutButton = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    return (
      <contextComponent.Consumer>
        {value => {
          const {isDark, changeMode} = value
          console.log(isDark)
          return (
            <Container>
              <NavHome to="/">
                <Image
                  src={`https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-${
                    isDark ? 'dark' : 'light'
                  }-theme-img.png`}
                  alt="website logo"
                />
              </NavHome>
              <Container2>
                <ButtonMode
                  type="button"
                  data-testid="theme"
                  onClick={changeMode}
                >
                  {isDark ? <Sun /> : <Moon />}
                </ButtonMode>
                <Image
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                />
                <Popup
                  modal
                  trigger={<Button type="button">Logout</Button>}
                  className="popup-content"
                >
                  {close => (
                    <ColumnContainer bgColor={!isDark ? '#f9f9f9' : '#272727'}>
                      <Para txtColor={isDark ? '#f9f9f9' : '#181818'}>
                        Are you sure, you want to logout?
                      </Para>
                      <RowContainer>
                        <CancelButton type="button" onClick={close}>
                          Cancel
                        </CancelButton>
                        <ConfirmButton
                          type="button"
                          onClick={this.logoutButton}
                        >
                          Confirm
                        </ConfirmButton>
                      </RowContainer>
                    </ColumnContainer>
                  )}
                </Popup>
              </Container2>
            </Container>
          )
        }}
      </contextComponent.Consumer>
    )
  }
}
export default withRouter(Header)
