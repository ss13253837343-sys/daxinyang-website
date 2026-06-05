import ContactForm from "../components/ContactForm";
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone size={28} />,
      title: "联系电话",
      content: "400-123-4567",
      subContent: "工作日 9:00-18:00",
    },
    {
      icon: <Mail size={28} />,
      title: "电子邮箱",
      content: "contact@innovtech.com",
      subContent: "24小时内回复",
    },
    {
      icon: <MapPin size={28} />,
      title: "公司地址",
      content: "上海市浦东新区张江高科技园区",
      subContent: "欢迎到访",
    },
  ];

  const faqs = [
    {
      question: "如何开始与我们合作？",
      answer: "您可以通过填写联系表单、拨打我们的电话或发送邮件的方式联系我们，我们的商务团队会在24小时内与您取得联系，了解您的需求并提供相应的解决方案。",
    },
    {
      question: "是否提供定制化服务？",
      answer: "是的，我们提供全方位的定制化服务。我们的技术团队会根据您的具体需求，量身定制适合您企业的解决方案，确保满足您的业务目标。",
    },
    {
      question: "项目周期一般多长？",
      answer: "项目周期根据项目的复杂程度和规模而定。一般来说，小型项目需要2-4周，中型项目需要1-3个月，大型项目可能需要3-6个月。我们会在项目启动前提供详细的项目计划和时间安排。",
    },
    {
      question: "是否提供售后支持服务？",
      answer: "是的，我们提供完善的售后支持服务。包括7x24小时技术支持、定期系统维护、功能升级等。我们的目标是确保您的系统稳定运行，并持续提供价值。",
    },
  ];

  return (
    <div>
      <section className="py-20 bg-gradient-to-br from-primary to-primaryLight">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold font-playfair mb-6">联系我们</h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              期待与您的合作，我们会竭诚为您服务
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{info.title}</h3>
                <p className="text-gray-700 font-medium mb-1">{info.content}</p>
                <p className="text-gray-500 text-sm">{info.subContent}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-primary mb-6 font-playfair">发送消息</h2>
              <ContactForm />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-6 font-playfair">常见问题</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <h3 className="text-lg font-bold text-primary mb-3 flex items-start">
                      <MessageSquare size={20} className="mr-3 flex-shrink-0 mt-0.5" />
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-gradient-to-br from-primary to-primaryLight p-8 rounded-xl text-white text-center">
                <h3 className="text-xl font-bold mb-4">准备好开始合作了吗？</h3>
                <p className="mb-6 text-gray-200">我们的团队随时准备为您提供专业的服务</p>
                <button className="bg-accent hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center mx-auto">
                  立即联系
                  <ArrowRight size={18} className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="h-96 bg-gray-200 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <MapPin size={48} className="mx-auto mb-4" />
          <p className="text-lg">地图位置</p>
          <p className="text-sm">(可集成真实地图服务)</p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
