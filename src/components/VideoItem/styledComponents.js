import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const ListItem = styled.li`
    display:flex;
    flex-direction:column;
    margin:20px;
    margin-left:0px;
    width:300px;
`
export const LinkStyle = styled(Link)`
    text-decoration:none;
    color:inherit;
`

export const Container = styled.div`
    display:flex;
    justify-content:space-between;
    margin-top:15px;
`
export const ProfileImage = styled.img`
    height:30px;
`
export const Image = styled.img`
    height:175px;
    width:300px;
`
export const ColumnContainer = styled.div`
    display:flex;
    flex-direction:column;
    margin-left:10px;
`
export const Para = styled.p`
    font-size:15px;
    margin-bottom:10px;
    color:${props => props.txtColor};
`

export const Year = styled.p`
    margin-left:15px;
    color:${props => props.txtColor};
    list-style-type:circle;
  &::before {
    content: '•';
    margin: 0 5px;
    color:${props => props.txtColor};
    font-weight: bolder;
  }
`

export const RowContainer = styled.div`
    display:flex;
`
