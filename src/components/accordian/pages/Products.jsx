import useFetch from "../../../hooks/useFetch";

function Products() {
  console.log("product test kar rha hu ")
  const {
    data,
    loading,
    error
  } = useFetch("https://dummyjson.com/products");

  console.log("HOOK DATA:", data);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="product-container">
      {data.products.map((item) => (
        <div key={item.id} className="product">
          <img src={item.thumbnail} alt={item.title} />
          <h3>{item.title}</h3>
          <p>${item.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Products;
