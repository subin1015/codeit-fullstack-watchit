import Link from "next/link";

export default async function MoviePage({ params }) {
  const { id } = await params;

  return (
    <>
      <h1>Movie 페이지 #{id}</h1>
      <Link href="/">홈으로</Link>
    </>
  );
}
