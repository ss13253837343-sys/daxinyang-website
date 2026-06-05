import { useState } from "react";
import { news } from "../data/mockData";
import { ArrowRight, Calendar, ChevronRight } from "lucide-react";

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedNews, setSelectedNews] = useState<typeof news[0] | null>(null);

  const categories = ["all", ...new Set(news.map((n) => n.category))];
  const filteredNews = selectedCategory === "all" ? news : news.filter((n) => n.category === selectedCategory);

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-primary to-primaryLight">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold font-playfair mb-6">新闻动态</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">了解公司最新资讯和行业动态</p>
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
            {filteredNews.map((newsItem) => (
              <article
                key={newsItem.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedNews(newsItem)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={newsItem.image}
                    alt={newsItem.title}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">{newsItem.category}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {newsItem.date}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3 line-clamp-2">{newsItem.title}</h3>
                  <p className="text-gray-600 line-clamp-3">{newsItem.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedNews && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-64 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
              >
                <ChevronRight className="rotate-180" size={24} />
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">{selectedNews.category}</span>
                <span className="text-gray-500 text-sm flex items-center">
                  <Calendar size={16} className="mr-1" />
                  {selectedNews.date}
                </span>
              </div>

              <h2 className="text-3xl font-bold text-primary mb-6 font-playfair">{selectedNews.title}</h2>
              
              <div className="text-gray-700 leading-relaxed">
                <p className="text-lg mb-4">{selectedNews.summary}</p>
                <p className="mb-4">{selectedNews.content}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default News;
