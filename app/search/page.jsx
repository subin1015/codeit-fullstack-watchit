import { redirect } from 'next/navigation';
import SearchForm from '@/components/SearchForm';

export default async function Search({ searchParams }) {
  const { q } = await searchParams;

  if (!q) {
    redirect('/');
  }

  return (
    <>
      <h1>watchit</h1>
      <SearchForm key={q} initialValue={q} />
      <h2>{q} 검색 결과</h2>
    </>
  );
}
