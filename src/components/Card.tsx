import Image from "next/image";

type CardContentType = {
  image: string;
  title: string;
  description: string;
};

export const Card = ({ image, title, description }: CardContentType) => {
  return (
    <div className="w-full max-w-[903px] rounded-2xl md:rounded-[32px] pt-6 px-4 md:p-6 border border-medium-gray bg-dark">
      <Image
        src={image}
        alt={title}
        width={856}
        height={346}
        className="rounded-2xl md:rounded-3xl h-48 md:h-[346px] object-cover object-center"
      />
      <div className="font-space-grotesk mt-6 md:px-10 flex flex-col gap-4 font-light pb-16">
        <h3 className="text-2xl md:text-4xl leading-8 font-medium text-beige">{title}</h3>
        <p className="font-space-grotesk text-base font-light text-beige">{description}</p>
      </div>
    </div>
  );
};
