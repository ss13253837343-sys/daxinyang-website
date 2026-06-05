import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">大信阳</h3>
            <p className="text-gray-300 mb-4">
              河南百事通企业营销策划有限公司，信阳本土最具影响力的互联网企业。
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white">首页</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white">公司简介</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">联系我们</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">旗下平台</h4>
            <p className="text-gray-300">大信阳、大信阳美食、大信阳楼市、大信阳抖音</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">联系我们</h4>
            <p className="text-gray-300">河南省信阳市羊山新区</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© {currentYear} 河南百事通企业营销策划有限公司. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
