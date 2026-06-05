import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { products, cases, news } from "../data/mockData";
import { ArrowRight, CheckCircle, Users, Award, TrendingUp } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: <CheckCircle size={40} />,
      title: "专业团队",
      description: "拥有资深技术专家和行业顾问，提供专业服务",
    },
    {
      icon: <Award size={40} />,
      title: "品质保证",
      description: "严格的质量管理体系，确保产品和服务质量",
    },
    {
      icon: <TrendingUp size={40} />,
      title: "持续创新",
      description: "紧跟技术发展趋势，不断推出创新产品",
    },
    {
      icon: <Users size={40} />,
      title: "客户至上",
      description: "以客户为中心，提供优质服务和支持",
    },
  ];

  return (
    <div>
      <Hero />

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              我们的优势
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              凭借专业的团队和丰富的经验，为客户提供优质的产品和服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center"
              >
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              产品与服务
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              提供多元化的产品和服务，满足不同客户的需求
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center bg-primary hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              查看全部产品
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              成功案例
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              我们的客户遍布各行各业，帮助众多企业实现数字化转型
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-block bg-primaryLight text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                    {caseItem.category}
                  </span>
                  <h3 className="text-xl font-bold text-primary mb-3">{caseItem.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{caseItem.description}</p>
                  <div className="grid grid-cols-3 gap-4">
                    {caseItem.metrics.map((metric, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl font-bold text-accent">{metric.value}</div>
                        <div className="text-sm text-gray-500">{metric.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/cases"
              className="inline-flex items-center bg-primary hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              查看全部案例
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              新闻动态
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              了解公司最新资讯和行业动态
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((newsItem) => (
              <article
                key={newsItem.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={newsItem.image}
                    alt={newsItem.title}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      {newsItem.category}
                    </span>
                    <span className="text-gray-500 text-sm">{newsItem.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3 line-clamp-2">
                    {newsItem.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-3">{newsItem.summary}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/news"
              className="inline-flex items-center bg-primary hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              查看全部新闻
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-primaryLight">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-6">
              准备好开始合作了吗？
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              无论您有什么需求，我们都能为您提供专业的解决方案
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center bg-accent hover:bg-orange-600 text-white px-10 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              立即联系我们
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
