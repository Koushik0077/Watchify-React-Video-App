import styled from 'styled-components'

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
export const Input = styled.input`
    width:25vw;
    height:5vh;
    margin-top:15px;
    padding:10px;
    outline:none;
`
export const SearchButton = styled.button`
    width:5vw;
    height:5vh;
    margin-top:15px;
`
export const UnorderedList = styled.ul`
    list-style-type:none;
    display:flex;
    flex-wrap:wrap;
    padding:0px;
`
export const ImageCont = styled.div`
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
`

export const ImageNoResults = styled.img`
    height:50vh;
    margin-top:30px;
`
export const Para = styled.p`
    font-size:15px;
    margin-bottom:20px;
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
export const LoaderCont = styled.div`
    display:flex;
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
