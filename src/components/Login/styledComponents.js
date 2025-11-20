import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-shadow: 2px 2px 2px 2px gray;
  padding:40px;
  border-radius:5px;
  margin-top:15vh;
`
export const Image = styled.img`
  height:50px;
  margin-bottom:3vh;
`
export const Label = styled.label`
  color:#475569;
  font-size:15px;
  font-weight:500;
  align-self:flex-start;
  margin-top:20px;
`

export const Input = styled.input`
  border:1px solid #94a3b8;
  outline:none;
  height:7vh;
  width:25vw;
  border-radius:5px;
  margin-top:5px;
  padding:10px;
`
export const LabelCb = styled.label`
  font-size:15px;
  margin-right:5px;
`
export const Container2 = styled.div`
  display:flex;
  justify-content:center;
  align-items:center;
  align-self:flex-start;
  margin-bottom:20px;
`
export const CheckBox = styled.input`
  height:35px;
  margin-right:10px;
`
export const Button = styled.button`
  width:100%;
  height:35px;
  border-radius:5px;
  border-width:0px;
  background-color:#3b82f6;
  outline:none;
  cursor:pointer;
  color:#ffffff;
`
export const Error = styled.p`
  color:#ff0000;
  font-size:15px;
  align-self:flex-start;
`
