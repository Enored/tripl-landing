import type { BlogStory } from "@/data/culturalTourStory";

type Props = {
  story: BlogStory;
};

export default function BlogStoryBody({ story }: Props) {
  return (
    <>
      {story.intro.map((paragraph, index) => (
        <p className={index === 0 ? "mb_28" : "mb_28"} key={`intro-${index}`}>
          {paragraph}
        </p>
      ))}

      {story.quote ? (
        <div className="quote text-center">
          <span className="divider mx-auto" />
          <p className="h4 mb_16">“{story.quote.text}”</p>
          <span className="text-title text_secodary-color fw-7">
            {story.quote.author}
          </span>
        </div>
      ) : null}

      {story.blocks.map((block, index) => (
        <div className="passage mb_28" key={`${block.title}-${index}`}>
          <h5 className="title mb_12">{block.title}</h5>
          {block.paragraphs.map((paragraph, pIndex) => (
            <p
              className={
                pIndex < block.paragraphs.length - 1 || block.note
                  ? "mb_8"
                  : undefined
              }
              key={`${block.title}-p-${pIndex}`}
            >
              {paragraph}
            </p>
          ))}
          {block.note ? (
            <p className="text-body-1">
              <strong>Good to know:</strong> {block.note}
            </p>
          ) : null}
          {block.imgSrc ? (
            <div className="img-thumbs mt_20">
              <img
                decoding="async"
                loading="lazy"
                width={885}
                height={498}
                alt={block.title}
                src={block.imgSrc}
              />
            </div>
          ) : null}
        </div>
      ))}

      <div className="img-thumbs mb_28">
        <img
          decoding="async"
          loading="lazy"
          width={885}
          height={498}
          alt={story.closingTitle}
          src={story.midImg}
        />
      </div>

      <div className="passage">
        <h5 className="title mb_12">{story.closingTitle}</h5>
        {story.closing.map((paragraph, index) => (
          <p
            className={index < story.closing.length - 1 ? "mb_8" : undefined}
            key={`closing-${index}`}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </>
  );
}
