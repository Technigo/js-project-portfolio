import styled from "styled-components";
import { Tag } from "../assets/Tag/TagComponent";

const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export default function TagList({ tags }) {
  return (
    <List>
      {tags.map((tag) => (
        <Tag key={tag} tagName={tag} />
      ))}
    </List>
  );
}
