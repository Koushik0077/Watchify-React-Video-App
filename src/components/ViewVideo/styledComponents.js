import styled from 'styled-components'
import {BiLike, BiDislike} from 'react-icons/bi'
import {RiPlayListAddLine} from 'react-icons/ri'

export const BiLikeImg = styled(BiLike)`
    font-size:20px;
    color:${({addColor}) => addColor || '#616e7c'};
`
export const BiDislikeImg = styled(BiDislike)`
    font-size:20px;
    color:${({addColor}) => addColor || '#616e7c'};
`
export const SaveImg = styled(RiPlayListAddLine)`
    font-size:20px;
    color:${({addColor}) => addColor || '#616e7c'};
`
export const Container = styled.div`
    display:flex;
    flex-direction:column;
    min-height:90vh;
    background-color:${props => props.bgColor};
    padding:30px;
`
export const Title = styled.p`
    font-size:17px;
    margin-top:20px;
    margin-bottom:5px;
    color:${props => props.txtColor}
`
export const NRowContainer = styled.div`
    display:flex;
    flex-direction:row
    justify-content:center;
    align-items:center;
    margin-top:15px;
`
export const SBRowContainer = styled(NRowContainer)`
    justify-content:space-between;
    align-items:center;
    width:100%;
    margin-bottom:25px;
`
export const Para = styled.p`
    font-size:16px;
    color:${props => props.txtColor}
`
export const Span = styled.span`
    font-size:30px;
    padding-left:10px;
    padding-right:10px;
    align-self:center;
    color:${props => props.txtColor};
`
export const Reactions = styled.button`
    background:none;
    outline:none;
    border-width:0px;
    padding-left:10px;
    color:${({addColor}) => addColor || 'none'}
`
export const Button = styled.div`
    background:inherit;
    border-width:0px;
    outline:none;
    margin-right:10px;
    
`
export const ProfileImage = styled.img`
    height:45px;
    width:45px;
    margin-top:15px;
`
export const ColumnContainer = styled.div`
    display:flex;
    flex-direction:column;
    margin-left:20px;
`
export const Description = styled(Para)`
    margin-left:65px;
    font-size:15px;
    margin-top:30px;
    color:${props => props.txtColor};
`
