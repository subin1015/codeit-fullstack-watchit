export default async function SearchPage({ searchParams }) {
  const { q } = await searchParams;

  return (
    <>
      <h1>watchit</h1>
      <p>{q} 검색 결과</p>
    </>
  );
}
