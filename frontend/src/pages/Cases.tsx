import { useState } from "react";
import { cases } from "../data/mockData";
import { ArrowRight, ChevronRight } from "lucide-react";

const Cases = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCase, setSelectedCase] = useState<typeof cases[0] | null>(null);

  const categories = ["all", ...new Set(cases.map((c) => c.category))];
  const filteredCases = selectedCategory === "all" ? cases : cases.filter((c) => c.category === selectedCategory);

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-primary to-primaryLight">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold font-playfair mb-6">成功案例</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">我们的客户遍布各行各业，帮助众多企业实现数字化转型</p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category ? "bg-primary text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category === "all" ? "全部" : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedCase(caseItem)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primaryLight text-white px-3 py-1 rounded-full text-sm font-medium">{caseItem.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-3">{caseItem.date}</div>
                  <h3 className="text-xl font-bold text-primary mb-3">{caseItem.title}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-3">{caseItem.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {caseItem.metrics.map((metric, index) => (
                      <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-accent mb-1">{metric.value}</div>
                        <div className="text-xs text-gray-500">{metric.name}</div>
                      </div>
                    ))}
                  </div>
                  
                  <button className="flex items-center text-primary font-medium hover:text-primary/80 transition-colors">
                    查看详情
                    <ArrowRight size={18} className="ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedCase && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedCase.image}
                alt={selectedCase.title}
                className="w-full h-64 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="rotate-180" size={24} />
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">{selectedCase.category}</span>
                <span className="text-gray-500 text-sm">{selectedCase.date}</span>
              </div>

              <h2 className="text-3xl font-bold text-primary mb-8 font-playfair">{selectedCase.title}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">{selectedCase.description}</p>
              
              <div className="grid grid-cols-3 gap-6">
                {selectedCase.metrics.map((metric, index) => (
                  <div key={index} className="text-center p-6 bg-gray-50 rounded-xl">
                    <div className="text-4xl font-bold text-accent mb-2">{metric.value}</div>
                    <div className="text-gray-600 font-medium">{metric.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cases;
