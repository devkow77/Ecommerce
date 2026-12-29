import { useEffect } from "react";
import { contentfulClient } from "./lib/contentful";
import { ProductsPage } from "./pages/ProductsPage";

function App() {
  useEffect(() => {
    contentfulClient
      .getEntries({
        content_type: "product",
        include: 2,
      })
      .then((response) => {
        console.log(response);
      })
      .catch(console.error);
  }, []);
  return <ProductsPage />;
}

export default App;
