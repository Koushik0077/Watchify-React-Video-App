import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const ListItem = styled.div`
    display:flex;
    flex-direction:row;
    justify-content:flex-start;
    align-items:center;
    margin:20px;
    margin-left:30px;
    width:90%;
`
export const LinkStyle = styled(Link)`
    text-decoration:none;
    color:inherit;
`
export const Image = styled.img`
    height:175px;
    width:300px;
`
export const ColumnContainer = styled.div`
    display:flex;
    flex-direction:column;
    margin-left:20px;
    align-self:flex-start;
`
export const Para = styled.p`
    font-size:15px;
    margin-bottom:10px;
    color:#909090;
`
export const Title = styled.p`
    font-size:25px;
    margin-bottom:10px;
    font-weight:500;
    color:${props => props.txtColor}
`
export const Year = styled.p`
    color:#909090;
    margin-left:15px;
    list-style-type:circle;
  &::before {
    content: '•';
    margin: 0 5px;
    color: black;
    font-weight: bolder;
  }
`

export const RowContainer = styled.div`
    display:flex;
`
