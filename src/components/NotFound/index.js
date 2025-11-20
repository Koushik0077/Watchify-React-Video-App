import {Component} from 'react'

import Header from '../Header'
import SideBar from '../SideBar'

import {
  Container,
  Container2,
  RowContainer,
  Image,
  Heading,
  NotFoundPara,
} from './styledComponents'

class NotFound extends Component {
  render() {
    return (
      <Container data-testid="home">
        <Header />
        <RowContainer>
          <SideBar />
          <Container2>
            <Image
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png"
              alt="not found"
            />
            <Heading>Page Not Found</Heading>
            <NotFoundPara>
              We are sorry, the page you requested could not be found.
            </NotFoundPara>
          </Container2>
        </RowContainer>
      </Container>
    )
  }
}
export default NotFound
