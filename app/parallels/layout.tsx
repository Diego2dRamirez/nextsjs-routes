export default function ParallelsLayout({
  children,
  analytics,
  chat,
  video,
}: Readonly<{
  children: React.ReactNode;
  analytics: React.ReactNode;
  chat: React.ReactNode;
  video: React.ReactNode;

}>) {
  return (
    <section>
      {children}

      <div>{analytics}</div>
      <div>{chat}</div>
      <div>{video}</div>
    </section>
  );
}
