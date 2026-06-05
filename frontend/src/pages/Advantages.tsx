import { advantages } from "../data/mockData";
import { Code, Users, Heart, Shield, CheckCircle } from "lucide-react";

const Advantages = () => {
  const advantagesWithIcons = advantages.map((adv, index) => {
    const icons = [Code, Users, Heart, Shield];
    const Icon = icons[index % icons.length];
    return { ...adv, Icon };
  });

  const benefits = [
    {
      title: "技术优势",
      description: "采用最新技术栈，确保产品性能和稳定性",
      items: ["前沿技术研究", "持续技术创新", "高性能架构设计", "安全可靠保障"],
    },
    {
      title: "服务优势",
      description: "专业的服务团队，提供全方位的技术支持",
      items: ["7x24小时服务", "快速响应机制", "专业技术支持", "定期系统维护"],
    },
    {
      title: "团队优势",
      description: "汇聚行业精英，打造一流服务团队",
      items: ["资深技术专家", "丰富项目经验", "持续学习成长", "高效团队协作"],
    },
  ];

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-primary to-primaryLight">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold font-playfair mb-6">
              企业优势
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              核心竞争力助力客户成功
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              核心优势
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              凭借核心竞争力，为客户提供卓越的产品和服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {advantagesWithIcons.map((advantage, index) => (
              <div
                key={advantage.id}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primaryLight flex items-center justify-center">
                    <advantage.Icon size={40} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{advantage.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{advantage.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 mb-6">{benefit.description}</p>
                </div>
                <ul className="space-y-3">
                  {benefit.items.map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle size={20} className="text-accent mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              数据说话
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              用数据证明我们的实力
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "成功案例" },
              { value: "200+", label: "企业客户" },
              { value: "99%", label: "客户满意度" },
              { value: "7x24", label: "服务支持" },
            ].map((stat, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-xl shadow-lg">
                <div className="text-5xl font-bold text-primary mb-3">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Advantages;
