import Timeline from "../components/Timeline";
import { companyInfo, advantages } from "../data/mockData";
import { Eye, Target, Users, Award } from "lucide-react";

const About = () => {
  const advantagesWithIcons = advantages.map((adv, index) => {
    const icons = [Eye, Target, Users, Award];
    const Icon = icons[index % icons.length];
    return { ...adv, Icon };
  });

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-primary to-primaryLight">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold font-playfair mb-6">
              关于我们
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              了解我们的企业愿景、使命和发展历程
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <Eye className="text-accent mr-3" size={32} />
                  <h2 className="text-2xl font-bold text-primary">企业愿景</h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {companyInfo.vision}
                </p>
              </div>

              <div>
                <div className="flex items-center mb-4">
                  <Target className="text-accent mr-3" size={32} />
                  <h2 className="text-2xl font-bold text-primary">企业使命</h2>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {companyInfo.mission}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-8">
              <div className="aspect-video bg-white rounded-lg shadow-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <Users size={64} className="mx-auto mb-4" />
                  <p>企业宣传图</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              发展历程
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              见证我们的成长历程和重要里程碑
            </p>
          </div>

          <Timeline items={companyInfo.history} />
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary font-playfair mb-4">
              我们的优势
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              凭借核心竞争力，为客户提供优质服务
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantagesWithIcons.map((advantage) => (
              <div
                key={advantage.id}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-center"
              >
                <div className="text-primary mb-4">
                  <advantage.Icon size={48} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-primary font-playfair mb-4">
                组织架构
              </h2>
              <p className="text-gray-600">{companyInfo.orgStructure}</p>
            </div>

            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8">
              <div className="text-center text-gray-500">
                <Users size={64} className="mx-auto mb-4" />
                <p className="text-lg">组织架构图展示区域</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
