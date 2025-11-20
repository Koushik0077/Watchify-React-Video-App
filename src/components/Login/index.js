import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import {
  Container,
  Form,
  Image,
  Label,
  Input,
  Container2,
  CheckBox,
  Button,
  Error,
  LabelCb,
} from './styledComponents'

class Login extends Component {
  state = {username: '', isShow: false, password: '', errorMsg: ''}

  fetchUserLoginApi = async event => {
    const {history} = this.props
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {
      username,
      password,
    }
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      const jwtToken = data.jwt_token
      Cookies.set('jwt_token', jwtToken, {expires: 30})
      history.replace('/')
    } else {
      this.setState({errorMsg: data.error_msg})
    }
  }

  showPassword = event => {
    const {checked} = event.target
    this.setState({isShow: checked})
  }

  updateUsername = event => {
    this.setState({username: event.target.value})
  }

  updatePassword = event => {
    this.setState({password: event.target.value})
  }

  render() {
    const {errorMsg, isShow} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <Container>
        <Form onSubmit={this.fetchUserLoginApi}>
          <Image
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="website logo"
          />
          <Label htmlFor="username">USERNAME</Label>
          <Input
            id="username"
            type="text"
            placeholder="Username"
            onChange={this.updateUsername}
          />
          <Label htmlFor="password">PASSWORD</Label>
          <Input
            id="password"
            type={`${isShow ? 'input' : 'password'}`}
            placeholder="Password"
            onChange={this.updatePassword}
          />
          <Container2>
            <CheckBox
              id="checkbox"
              type="checkbox"
              onChange={this.showPassword}
              checked={isShow}
            />
            <LabelCb htmlFor="checkbox">Show Password</LabelCb>
          </Container2>
          <Button type="submit">Login</Button>
          <Error>{errorMsg && `*${errorMsg}`}</Error>
        </Form>
      </Container>
    )
  }
}
export default Login
