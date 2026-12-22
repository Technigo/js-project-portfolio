import { useState } from "react";
import styled from "styled-components";
import { asset } from "../assets/asset";
import { trailers } from "../Trailers";
import { PlaceLabel } from "./Award";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${(props) => (props.$big ? 400 : 300)}px), 1fr));
  gap: 36px 28px;
`;

// The whole card is a link (h2 a::after), and only the sound button lies above it
const Card = styled.article`
  position: relative;

  h2 a::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 14px;
  }

  .cover {
    position: relative;
    z-index: 2;
    pointer-events: none;
    overflow: hidden;
    aspect-ratio: 3 / 2;
    border: 1px solid var(--line);
    border-radius: 14px;
  }

  .cover .photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.35s ease;
  }

  &:hover .cover .photo {
    transform: scale(1.03);
  }

  @media (prefers-reduced-motion: reduce) {
    .cover .photo {
      transition: none;
    }
  }
`;

const Badge = styled.span`
  position: absolute;
  bottom: 12px;
  left: 12px;
  max-width: calc(100% - 24px);
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface);
  font-size: 13px;
  font-weight: 500;
`;

const Info = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 8px 0;

  > div {
    flex: 1;
    min-width: 0;
  }

  h2 {
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }

  p {
    font-size: 15px;
    line-height: 1.35;
    color: var(--muted);
  }
`;

// Who organized the hackathon, and when
const Organizer = styled.small`
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 8px;
  font-size: 14px;
  font-weight: 500;

  img {
    width: 16px;
    height: 16px;
    object-fit: contain;
  }
`;

const Logo = styled.img`
  flex: none;
  width: 40px;
  height: 40px;
  border: 1px solid var(--line);
  border-radius: 11px;
`;

// Without a mouse there is no hover, so there the trailers play while they are on the screen
const noHover = window.matchMedia("(hover: none)").matches;

// The trailer under the mouse plays. The first one plays from the start (`demo`), to show that the cards are films.
export default function CardGrid({ items, base, big, demo }) {
  const [active, setActive] = useState(demo ? items[0].slug : null);

  return (
    <Grid $big={big}>
      {items.map((item) => {
        const Trailer = trailers[item.trailer];
        return (
          <Card
            key={item.slug}
            onPointerEnter={() => setActive(item.slug)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(item.slug)}
          >
            <div className="cover">
              {Trailer ? (
                <Trailer active={noHover || active === item.slug} />
              ) : (
                <img className="photo" src={asset(item.imgSrc)} alt={item.imgAlt} />
              )}
              {item.badge && !item.organizerLogo && <Badge>{item.badge}</Badge>}
            </div>
            <Info>
              <Logo src={asset(item.logo)} alt="" />
              <div>
                <h2>
                  <a href={`#/${base}/${item.slug}`}>{item.title}</a>
                </h2>
                <p>{item.short}</p>
                {item.organizerLogo && (
                  <Organizer>
                    <img src={asset(item.organizerLogo)} alt="" />
                    {item.badge}
                  </Organizer>
                )}
              </div>
              {item.award && <PlaceLabel>{item.award}</PlaceLabel>}
            </Info>
          </Card>
        );
      })}
    </Grid>
  );
}
