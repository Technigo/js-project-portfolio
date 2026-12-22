import styled from "styled-components";
import { ContactTile } from "./ContactTile";
import { contacts, linkProps } from "./contactList";

const Box = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 14px;
  color: var(--muted);

  a {
    display: flex;
    align-items: center;
    gap: 12px;
    width: fit-content;
  }

  a:hover {
    color: var(--text);
  }

  a > span:first-child {
    transition: transform 0.2s ease;
  }

  a:hover > span:first-child {
    transform: translateY(-2px);
  }

  @media (prefers-reduced-motion: reduce) {
    a > span:first-child {
      transition: none;
    }
  }
`;

const Row = styled.div`
  display: flex;
  gap: 12px;
`;

const Tile = ({ icon: Icon, color }) => (
  <ContactTile $color={color} $size={38} aria-hidden="true">
    <Icon width={19} height={19} />
  </ContactTile>
);

export default function Contacts() {
  const [mail, whatsapp, ...profiles] = contacts;

  return (
    <Box>
      {[mail, whatsapp].map((contact) => (
        <a key={contact.name} {...linkProps(contact.link)} aria-label={`${contact.name}: ${contact.text}`}>
          <Tile {...contact} />
          <span>{contact.text}</span>
        </a>
      ))}
      <Row>
        {profiles.map((contact) => (
          <a key={contact.name} {...linkProps(contact.link)} aria-label={contact.name} title={contact.name}>
            <Tile {...contact} />
          </a>
        ))}
      </Row>
    </Box>
  );
}
