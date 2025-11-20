import styled from 'styled-components'
import {SiYoutubegaming} from 'react-icons/si'

export const Container = styled.div`
    display:flex;
    flex-direction:column;
    min-height:100vh;
    background-color:${props => props.bgColor};
`
export const RowContainer = styled.div`
    display:flex;
    flex-direction:row;
`
export const ColumnContainer = styled.div`
    display:flex;
    flex-direction:column;
    width:80vw;
`
export const UnorderedList = styled.ul`
    list-style-type:none;
    display:flex;
    flex-wrap:wrap;
    padding:0px;
    background-color:${props => props.bgColor};
    min-height:70vh;
`
export const RowStyleContainer = styled(RowContainer)`
    background-color:${props => props.bgColor};
    padding:30px;
    align-items:center;
`

export const RowImgContainer = styled(RowContainer)`
    width:65px;
    height:65px;
    border-radius:50%;
    background-color:#cbd5e1;
    justify-content:center;
    align-items:center;
    margin-right:20px;
`
export const FireImg = styled(SiYoutubegaming)`
  font-size:30px;
  align-self:center;
  color:#ff0b37;
`
export const H1 = styled.h1`
    color:${props => props.txtColor};
`

export const LoaderCont = styled.div`
    display:flex;
    justify-content:center;
    align-items:center;
    align-self:center;
`
export const ImageCont = styled.div`
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
`
export const Heading = styled.h1`
    font-size:20px;
    margin-bottom:15px;
    margin-top:30px;
    font-weight:500;
    color:${props => props.txtColor};
`
export const FailureImg = styled.img`
    height:250px;
    margin-top:30px;
`
export const FailurePara = styled.p`
    text-align:center;
    margin:20px;
    font-weight:500;
    color:${props => props.txtColor};
`
export const RetryButton = styled.button`
    background-color:#4f46e5;
    border-width:0px;
    outline:none;
    width:100px;
    height:35px;
    color:#ffffff;
    border-radius:5px;
    margin-bottom:20px;
`
