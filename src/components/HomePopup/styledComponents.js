import styled from 'styled-components'

export const Container = styled.div`
    display:flex;
    flex-direction:column;
    padding:20px;
    align-self:flex-start;
`

export const RowContainer = styled.div`
  background-image:url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size:cover;
  height:35vh;
  width:70vw;
  display:flex;
`
export const Image = styled.img`
  height:25px;
  align-self:flex-start;
`
export const Para = styled.p`
  font-size:20px;
  margin-top:15px;
  margin-bottom:20px;
`

export const Button = styled.button`
  align-self:flex-start;
  border:2px solid #00306e;
  background:none;
  color:#00306e;
  width:100px;
  height:35px;
  outline:none;
`
export const Remove = styled.button`
  background:none;
  outline:none;
  border-width:0px;
  margin-right:7vw;
  align-self:flex-start;
  font-size:20px;
`
