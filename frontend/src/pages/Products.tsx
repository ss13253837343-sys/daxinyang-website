import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/mockData";
import { Check, X } from "lucide-react";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [compareMode, setCompareMode] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const toggleProductSelection = (productId: string) => {
    setSelectedProducts((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length < 3) {
        return [...prev, productId];
      }
      return prev;
    });
  };

  const productsToCompare = products.filter((p) =>
    selectedProducts.includes(p.id)
  );

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-primary to-primaryLight">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold font-playfair mb-6">
              产品与服务
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              多元化的产品和服务，满足不同客户的需求
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category === "all" ? "全部" : category}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCompareMode(!compareMode)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                compareMode
                  ? "bg-accent text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {compareMode ? "取消对比" : "产品对比"}
            </button>
          </div>

          {compareMode && selectedProducts.length > 0 && (
            <div className="mt-6 bg-accent/10 border border-accent/30 rounded-lg p-4">
              <p className="text-sm text-accent mb-2">
                已选择 {selectedProducts.length} 个产品进行对比（最多3个）
              </p>
            </div>
          )}
        </div>
      </section>

      {compareMode && productsToCompare.length > 1 && (
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-primary font-playfair mb-8 text-center">
              产品对比
            </h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-primary">
                      <th className="text-white p-4 text-left w-1/4">
                        特性
                      </th>
                      {productsToCompare.map((product) => (
                        <th
                          key={product.id}
                          className="text-white p-4 text-center"
                        >
                          {product.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4 font-medium text-gray-700">
                        分类
                      </td>
                      {productsToCompare.map((product) => (
                        <td key={product.id} className="p-4 text-center">
                          {product.category}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b bg-gray-50">
                      <td className="p-4 font-medium text-gray-700">
                        描述
                      </td>
                      {productsToCompare.map((product) => (
                        <td key={product.id} className="p-4 text-center">
                          {product.description}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium text-gray-700">
                        功能特性
                      </td>
                      {productsToCompare.map((product) => (
                        <td key={product.id} className="p-4">
                          <ul className="space-y-2">
                            {product.features.map((feature, index) => (
                              <li
                                key={index}
                                className="flex items-center justify-center text-sm"
                              >
                                <Check size={16} className="text-accent mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="relative">
                {compareMode && (
                  <button
                    onClick={() => toggleProductSelection(product.id)}
                    className={`absolute top-4 left-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      selectedProducts.includes(product.id)
                        ? "bg-accent text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100 shadow-lg"
                    }`}
                  >
                    {selectedProducts.includes(product.id) ? (
                      <Check size={18} />
                    ) : (
                      <X size={18} />
                    )}
                  </button>
                )}
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
