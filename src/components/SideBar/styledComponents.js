import styled from 'styled-components'

import {Link} from 'react-router-dom'

import {MdHome, MdPlaylistAdd} from 'react-icons/md'
import {HiFire} from 'react-icons/hi'
import {SiYoutubegaming} from 'react-icons/si'

export const Container = styled.div`
  display:flex;
  flex-direction:column;
  width:20vw;
  height:90vh;
  padding:20px;
  justify-content:space-between;
`
export const NavLink = styled(Link)`
  text-decoration:none;
  color:inherit;
`
export const Container2 = styled.ul`
  display:flex;
  flex-direction:column;
  width:100%;
  list-style-type:none;
  padding:0px;
`

export const Container3 = styled.div`
  display:flex;
  flex-direction:column;
  width:80%;
`
export const MRowContainer = styled.li`
  background-color:${({addColor}) => addColor || 'transparent'};
  display:flex;
  align-items:center;
  height:35px;
  width:100%;
`
export const RowContainer = styled.div`
  display:flex;
  flex-direction:row;
  color:#1e293b;
`
export const HomeImg = styled(MdHome)`
  font-size:20px;
  margin-right:10px;
  color:${({addColor}) => addColor || '#606060'};
`
export const FireImg = styled(HiFire)`
  font-size:20px;
  margin-right:10px;
  color:${({addColor}) => addColor || ' #606060'};
`
export const GamingImg = styled(SiYoutubegaming)`
  font-size:20px;
  margin-right:10px;
  color:${({addColor}) => addColor || ' #606060'};
`
export const PlayListImg = styled(MdPlaylistAdd)`
  font-size:20px;
  margin-right:10px;
  color:${({addColor}) => addColor || ' #606060'};
`
export const Para = styled.p`
  font-size:15px;
  align-self:center;
  color:${props => props.txtColor}
`

export const Para2 = styled.p`
  font-size:15px;
  font-weight:500;
  margin-bottom:10px;
  color:${props => props.txtColor};
`
export const LogoContainer = styled.div`
  display:flex;
  justify-content:space-between;
  margin-bottom:20px;
  width:80%
`
export const LogoImg = styled.img`
  height:30px;
`
