import {Component} from 'react'
import {IoIosClose} from 'react-icons/io'
import {
  Container,
  Image,
  Para,
  Button,
  RowContainer,
  Remove,
} from './styledComponents'

class HomePopup extends Component {
  state = {visible: true}

  handleClose = () => {
    this.setState({visible: false})
  }

  render() {
    const {visible} = this.state
    if (!visible) return null // hide popup when closed

    return (
      <RowContainer data-testid="banner">
        <Container>
          <Image
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="nxt watch logo"
          />
          <Para>
            Buy Nxt Watch Premium prepaid plans with
            <br /> UPI
          </Para>
          <Button>GET IT NOW</Button>
        </Container>
        <Remove type="button" data-testid="close" onClick={this.handleClose}>
          <IoIosClose />
        </Remove>
      </RowContainer>
    )
  }
}

export default HomePopup
