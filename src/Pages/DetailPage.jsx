import styled from "styled-components";
import { asset } from "../assets/asset";
import { trailers } from "../Trailers";
import { PlaceLabel } from "../Components/Award";
import TagList from "../Components/TagList";
import { BlackButton, WhiteButton } from "../assets/Button/Button";

const Back = styled.a`
  display: inline-block;
  margin-bottom: 20px;
  color: var(--muted);
  font-weight: 500;

  &:hover {
    color: var(--text);
  }
`;

const Cover = styled.img`
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  border: 1px solid var(--line);
  border-radius: 14px;
`;

const TrailerBox = styled.div`
  max-width: 820px;
  margin: 0 auto;
  border-radius: 18px;
`;

// Several pictures become a row that scrolls sideways
const Strip = styled.div`
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;

  img {
    flex: none;
    width: min(86%, 500px);
    aspect-ratio: 3 / 2;
    object-fit: cover;
    border: 1px solid var(--line);
    border-radius: 14px;
    scroll-snap-align: start;
  }
`;

const Column = styled.article`
  max-width: 640px;
  margin: 44px auto 0;
  font-size: 17px;
  line-height: 1.45;

  h2 {
    margin-bottom: 14px;
    font-size: 24px;
    font-weight: 500;
    letter-spacing: -0.02em;
  }

  figcaption {
    margin-top: 10px;
    font-size: 15px;
    color: var(--muted);
  }
`;

const Head = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;

  > div:first-child {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  h1 {
    font-size: clamp(28px, 5vw, 36px);
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.03em;
  }
`;

const Logo = styled.img`
  flex: none;
  width: 40px;
  height: 40px;
  border: 1px solid var(--line);
  border-radius: 11px;
`;

const Award = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-bottom: 20px;
  font-weight: 500;
`;

const MyPart = styled.section`
  margin-top: 28px;
  padding: 22px 24px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);

  h2 {
    font-size: 18px;
    font-weight: 600;
  }

  ul {
    margin-top: 10px;
    padding-left: 20px;
  }

  li + li {
    margin-top: 6px;
  }
`;

const Tags = styled.div`
  margin-top: 40px;
`;

const More = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 48px;
  padding-top: 40px;
  border-top: 1px dashed var(--line);

  strong {
    display: block;
    font-weight: 600;
  }

  ul {
    padding-left: 22px;
  }

  li + li {
    margin-top: 8px;
  }

  p a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  figure img {
    max-width: min(100%, 460px);
    border: 1px solid var(--line);
    border-radius: 12px;
  }
`;

const Facts = styled.dl`
  dd img {
    display: inline-block;
    width: 20px;
    height: 20px;
    margin-right: 8px;
    object-fit: contain;
    vertical-align: -4px;
  }

  div {
    display: grid;
    grid-template-columns: 130px 1fr;
    gap: 16px;
    padding: 12px 0;
    border-top: 1px solid var(--line);
  }

  div:first-child {
    padding-top: 0;
    border-top: 0;
  }

  dt {
    color: var(--muted);
  }

  dd {
    margin: 0;
    font-weight: 500;
  }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

export default function DetailPage({ item, base, backLabel }) {
  const buttons = item.button || [];
  const article = buttons.find((btn) => btn.name === "readarticlelinkedin");
  const links = buttons.filter((btn) => btn !== article);
  const Trailer = trailers[item.trailer];
  const images = [{ src: item.imgSrc, alt: item.imgAlt }, ...(item.images || [])];
  const hasMore = item.facts || item.event || item.points || item.gallery || item.team || article;

  return (
    <>
      <Back href={`#/${base}`}>← {backLabel}</Back>

      {Trailer ? (
        <TrailerBox>
          <Trailer controls />
        </TrailerBox>
      ) : images.length > 1 ? (
        <Strip tabIndex={0} role="group" aria-label={`Pictures of ${item.title}`}>
          {images.map((img) => (
            <img key={img.src} src={asset(img.src)} alt={img.alt} />
          ))}
        </Strip>
      ) : (
        <Cover src={asset(images[0].src)} alt={images[0].alt} />
      )}

      <Column>
        <Head>
          <div>
            <Logo src={asset(item.logo)} alt="" />
            <h1>{item.title}</h1>
          </div>
          {links.length > 0 && (
            <Buttons>
              {links.map((btn) => (
                <WhiteButton key={btn.link} type={btn.name} href={btn.link} />
              ))}
            </Buttons>
          )}
        </Head>

        {item.award && (
          <Award>
            <PlaceLabel>{item.award}</PlaceLabel>
            {item.awardText}
          </Award>
        )}

        <p>{item.description}</p>

        {item.myPart && (
          <MyPart>
            <h2>What I did</h2>
            <ul>
              {item.myPart.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </MyPart>
        )}

        {item.tags?.length > 0 && (
          <Tags>
            <TagList tags={item.tags} />
          </Tags>
        )}

        {hasMore && (
          <More>
            {item.facts && (
              <Facts>
                {Object.entries(item.facts).map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>
                      {name === "Organized by" && item.organizerLogo && <img src={asset(item.organizerLogo)} alt="" />}
                      {value}
                    </dd>
                  </div>
                ))}
              </Facts>
            )}
            {item.event && <div>{item.event}</div>}
            {item.points && (
              <section>
                <h2>{item.pointsTitle || "Highlights"}</h2>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </section>
            )}
            {Trailer &&
              item.images?.map((photo) => (
                <figure key={photo.src}>
                  <img src={asset(photo.src)} alt={photo.alt} />
                </figure>
              ))}
            {item.gallery?.map((photo) => (
              <figure key={photo.src}>
                <img src={asset(photo.src)} alt={photo.alt} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
            {item.team && (
              <p>
                Built together with{" "}
                {item.team.map((person, i) => (
                  <span key={person.name}>
                    {i > 0 && (i === item.team.length - 1 ? " and " : ", ")}
                    <a href={person.link} target="_blank" rel="noopener noreferrer">
                      {person.name}
                    </a>
                  </span>
                ))}
              </p>
            )}
            {article && (
              <Buttons>
                <BlackButton type={article.name} href={article.link} />
              </Buttons>
            )}
          </More>
        )}
      </Column>
    </>
  );
}
