import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const ListItem = styled.li`
    display:flex;
    flex-direction:column;
    justify-content:flex-start;
    margin:20px;
    margin-left:30px;
    width:250px;
`
export const LinkStyle = styled(Link)`
    text-decoration:none;
    color:inherit;
`
export const Image = styled.img`
    width:225px;
    height:300px;
    margin-bottom:15px;
`
export const ColumnContainer = styled.div`
    display:flex;
    flex-direction:column;
`
export const Para = styled.p`
    font-size:15px;
    margin-bottom:10px;
    color:${props => props.txtColor};
`
export const Title = styled.p`
    font-size:17px;
    margin-bottom:10px;
    font-weight:500;
    color:${props => props.txtColor};
`

export const RowContainer = styled.div`
    display:flex;
`
