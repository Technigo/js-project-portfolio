import styled from "styled-components";
import { menu } from "./menu";
import Contacts from "./Contacts";
import { ContactTile } from "./ContactTile";
import Walker from "./Walker";

const Side = styled.aside`
  position: sticky;
  top: var(--header);
  height: calc(100vh - var(--header));
  padding: 36px 30px 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  overflow-y: auto;
  background: var(--bg);
  border-right: 1px solid var(--line);

  @media (min-width: 901px) and (max-height: 790px) {
    gap: 12px;
    padding: 20px 30px;
  }

  @media (max-width: 900px) {
    z-index: 9;
    height: auto;
    padding: 10px 16px;
    background: var(--bg);
    border-right: 0;
    border-bottom: 1px solid var(--line);

    > div {
      display: none;
    }
  }
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;

  @media (max-width: 900px) {
    flex-direction: row;
    overflow-x: auto;
    scrollbar-width: none;
  }
`;

const Item = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 6px;
  border: 1px solid transparent;
  border-radius: 14px;
  font-weight: 500;
  white-space: nowrap;

  @media (min-width: 901px) and (max-height: 790px) {
    padding: 3px 6px;
  }

  &:hover {
    background: var(--soft);
  }

  &[aria-current="page"] {
    background: var(--surface);
    border-color: var(--line);
  }

  @media (max-width: 900px) {
    gap: 8px;
    padding: 6px 14px 6px 6px;
    font-size: 14px;
  }
`;

export default function Sidebar({ page }) {
  return (
    <Side>
      <Nav aria-label="Main menu">
        {menu.map((item) => (
          <Item key={item.id} href={`#/${item.id}`} aria-current={page === item.id ? "page" : undefined}>
            <ContactTile $color={item.color} $size={36} aria-hidden="true">
              {item.icon}
            </ContactTile>
            {item.label}
          </Item>
        ))}
      </Nav>
      <Walker />
      <Contacts />
    </Side>
  );
}
