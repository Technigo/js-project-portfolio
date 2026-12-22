import styled from "styled-components";
import PageIntro from "../Components/PageIntro";
import CardGrid from "../Components/CardGrid";
import EventBadges from "../Components/EventBadges";
import FrameGallery from "../Components/FrameGallery";

const GroupTitle = styled.h2`
  margin: 0 0 22px;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.01em;

  &:not(:first-of-type) {
    margin: 64px 0 22px;
  }
`;

export default function CollectionPage({ title, text, items, base }) {
  const winners = items.filter((item) => item.award);

  let content = <CardGrid items={items} base={base} big demo />;
  if (base === "certificates") content = <FrameGallery items={items} base={base} />;
  else if (base === "events") content = <EventBadges items={items} base={base} />;
  else if (winners.length > 0) {
    content = (
      <>
        <GroupTitle>Winning projects</GroupTitle>
        <CardGrid items={winners} base={base} big demo />
        <GroupTitle>More hackathons</GroupTitle>
        <CardGrid items={items.filter((item) => !item.award)} base={base} big />
      </>
    );
  }

  return (
    <>
      <PageIntro title={title}>{text}</PageIntro>
      {content}
    </>
  );
}
