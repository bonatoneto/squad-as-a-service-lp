export default function Container({
  children,
  scroll = false,
}: {
  children: React.ReactNode;
  scroll?: boolean;
}) {
  return (
    <div className={`max-w-[1440px] xl:px-20 m-auto ${scroll === true ? "px-0" : "px-4"}`}>
      {children}
    </div>
  );
}
