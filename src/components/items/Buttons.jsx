import styled from "styled-components";


const ButtonBase = styled.div`
  background: #300000ff;
  color: #f7eeeb;
  display: flex;
  align-items: center;
  width: 60%;
  max-width: 303px;
  border-radius: 12px;
  font-size: 16px;    
  font-family: inherit;
  padding: 4px 12px;
  gap: 16px;
  margin-bottom: 13px;
  text-decoration: none;
  cursor: pointer;

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover {
     transform: scale(1.1);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  }
`;

// for demo + github links
export const LinkButton = styled(ButtonBase).attrs({ as: "a" })`
 text-decoration: underline;
 `;

// for read article 
export const ActionButton = styled(ButtonBase).attrs({ as: "button" })`
margin-top: 10px;
border:none;
`;



//show more/less buttons:
export const ToggleButton = styled(ButtonBase).attrs({ as: "button" })`
 background-color: ${({ $active }) => ($active ? "#300000ff" : "#f8f8f7ff")};
 color: ${({ $active }) => ($active ? "#f8f8f7ff" : "#300000ff")};
 border: 1px solid #300000ff; 
 border-radius: 12px; 
 padding: 4px 12px; 
 font-size: 16px; 
 width: auto; 
 display: flex; 
 margin: 30px auto 0; 
 cursor: pointer; 
 `;
