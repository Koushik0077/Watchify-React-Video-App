import styled from 'styled-components'
import {Link} from 'react-router-dom'
import {IoIosMoon} from 'react-icons/io'
import {IoSunnyOutline} from 'react-icons/io5'

export const Container = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:15px;
  padding-left:30px;
  padding-right:30px;
`
export const NavHome = styled(Link)`
  color:inherit;
  text-decoration:none;
`
export const Image = styled.img`
  height:30px;
`
export const Container2 = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  width:15vw;
`
export const Button = styled.button`
  border:2px solid #3b82f6;
  background:inherit;
  color: #3b82f6;
  width:100px;
  height:35px; 
  border-radius:5px;
`
export const Moon = styled(IoIosMoon)`
  font-size:30px;
`
export const Sun = styled(IoSunnyOutline)`
  font-size:30px;
  color:#f9f9f9
`
export const RowContainer = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
`
export const Para = styled.p`
  font-size:18px;
  color:${props => props.txtColor};
`
export const ColumnContainer = styled.div`
  display:flex;
  flex-direction:column;
  justify-content:space-around;
  align-items:center;
  background-color:${props => props.bgColor};
  width:350px;
  height:175px;
  border-radius:10px;
  padding:20px;
`
export const CancelButton = styled(Button)`
  border:1.5px solid #475569;
  color:#94a3b8;
  margin-right:10px;
`
export const ConfirmButton = styled(Button)`
  border:0px;
  background-color:#3b82f6;
  color:#ebebeb;
  margin-left:10px;
`
export const ButtonMode = styled.button`
  background:none;
  outline:none;
  border-width:0px;
`
