import Link from 'next/link';
import { getMovie } from '@/lib/api';

export default async function Movie({ params }) {
  const { id } = await params;
  const movie = await getMovie(id);

  return (
    <>
      <h1>{movie.title}</h1>
      <img src={movie.posterUrl} alt={movie.title} />
      <Link href="/">홈으로</Link>
    </>
  );
}
