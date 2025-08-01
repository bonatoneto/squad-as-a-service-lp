import Image from "next/image";
import Marquee from "react-fast-marquee";

export default function Brands() {
  return (
    <div className="relative flex w-screen h-36 bg-off-white">
      <div className="absolute inset-0 bg-black opacity-25" />
      <Marquee className="flex gap-20">
        <ul className="flex md:w-screen justify-around items-center gap-20 h-36">
          <li className="min-w-max">
            <Image src="/images/logo-google.svg" alt="Logomarca Google" width={135} height={45} />
          </li>
          <li className="min-w-max">
            <Image
              src="/images/logo-free-letics.svg"
              alt="Logomarca Free Letics"
              width={86}
              height={51}
            />
          </li>
          <li className="min-w-max">
            <Image src="/images/logo-penso.svg" alt="Logomarca Penso" width={144} height={34} />
          </li>
          <li className="min-w-max">
            <Image
              src="/images/logo-sollutio.svg"
              alt="Logomarca Sollutio"
              width={192}
              height={33}
            />
          </li>
        </ul>
      </Marquee>
    </div>
  );
}
