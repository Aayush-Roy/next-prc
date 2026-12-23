const Page = async ({ params }) => {
  const { id } = await params;

  return (
    <div>
      <h1>Product Id page {id}</h1>
    </div>
  );
};

export default Page;