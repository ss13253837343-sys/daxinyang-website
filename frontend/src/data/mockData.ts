
export interface HistoryItem {
  year: string;
  title: string;
  description: string;
}

export interface CompanyInfo {
  vision: string;
  mission: string;
  history: HistoryItem[];
  orgStructure: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  image: string;
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  metrics: { name: string; value: string }[];
  date: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  date: string;
  image: string;
}

export const companyInfo: CompanyInfo = {
  vision: "成为信阳本土最具影响力的互联网企业，服务信阳人民，推动信阳发展",
  mission: "致力于信阳本土的发展，热衷于自媒体运营，为市民提供全方位的便民服务，为客户提供专业的新媒体整合营销方案",
  history: [
    {
      year: "2014",
      title: "公司成立",
      description: "河南百事通企业营销策划有限公司在信阳正式成立，专注于互联网及泛娱乐领域。",
    },
    {
      year: "2015",
      title: "萌娃之星",
      description: "成功举办信阳萌娃选拔赛，历时近2个月，千名选手同台表演，引起全城关注。",
    },
    {
      year: "2017",
      title: "大信阳楼市创立",
      description: "大信阳楼市创立，延续互联网+房地产垂直型平台，用户注册超5万。",
    },
    {
      year: "2018",
      title: "神曲营销",
      description: "推出《2018大信阳神曲》，成功打造事件营销四部曲，引爆全城话题。",
    },
    {
      year: "2020",
      title: "吃货节",
      description: "成功举办天润*大信阳优选美食节，招商60个品牌，动用全平台70万+粉丝资源。",
    },
  ],
  orgStructure: "专业高效的新媒体运营团队，深耕信阳本土市场多年",
};

export const products: Product[] = [
  {
    id: "1",
    name: "微信公众号代运营",
    category: "新媒体服务",
    description: "专业微信公众号代运营，包括微官网搭建、创意H5、小程序开发等全方位服务。",
    features: ["微信官网", "互动游戏", "创意H5", "定制小程序"],
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=wechat%20official%20account%20social%20media%20marketing%20mobile%20interface&image_size=square_hd",
  },
  {
    id: "2",
    name: "抖音代运营",
    category: "短视频服务",
    description: "信阳独家做抖音运营的专业团队，拥有信阳姑娘大凌子等抖音大号，20万+粉丝。",
    features: ["短视频拍摄", "专业直播", "内容策划", "粉丝运营"],
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=douyin%20short%20video%20social%20media%20content%20creation%20studio&image_size=square_hd",
  },
  {
    id: "3",
    name: "活动策划执行",
    category: "活动服务",
    description: "提供专业活动策划、执行、展演活动、展览展会等服务，与众多知名企业合作。",
    features: ["活动策划", "线下执行", "展览展会", "专业服务"],
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=event%20planning%20and%20execution%20professional%20event%20staging%20and%20organization&image_size=square_hd",
  },
  {
    id: "4",
    name: "小程序开发",
    category: "技术服务",
    description: "集字/砍价/拼团等超级流量小程序，结合社群推广，瞬间达到品牌曝光效果。",
    features: ["集字系统", "砍价功能", "拼团活动", "开盘选车位"],
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=wechat%20miniprogram%20development%20mobile%20application%20tech%20interface&image_size=square_hd",
  },
];

export const advantages: Advantage[] = [
  {
    id: "1",
    title: "80万+粉丝矩阵",
    description: "自持微信大号粉丝合计80万+，全平台推广资源，覆盖信阳数十万市民。",
    icon: "users",
  },
  {
    id: "2",
    title: "本土深耕多年",
    description: "信阳本土互联网企业，成立于2014年，深知信阳市场，了解本地需求。",
    icon: "map-pin",
  },
  {
    id: "3",
    title: "全平台覆盖",
    description: "微信公众号、抖音、APP、网站等多平台资源，提供全方位的整合营销服务。",
    icon: "globe",
  },
  {
    id: "4",
    title: "成功案例丰富",
    description: "吃货节、相亲会、寻找锦鲤等大量成功案例，赢得良好口碑。",
    icon: "star",
  },
];

export const cases: CaseStudy[] = [
  {
    id: "1",
    title: "2020年天润吃货节",
    category: "美食活动",
    description: "大信阳动用全平台推广资源及70万+粉丝群体，招商60个品牌，塑造美食行业营销新模式。",
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=food%20festival%20event%20crowd%20of%20people%20enjoying%20food%20in%20xinyang%20china&image_size=square_hd",
    metrics: [
      { name: "招商品牌", value: "60个" },
      { name: "覆盖人群", value: "70万+" },
      { name: "全城关注", value: "100%" },
    ],
    date: "2020",
  },
  {
    id: "2",
    title: "大信阳美食寻找锦鲤",
    category: "营销活动",
    description: "轰动一时的寻找锦鲤活动，总阅读量57261次，参与人数212726人，参与商家56家。",
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=lucky%20draw%20promotion%20event%20social%20media%20viral%20marketing%20campaign&image_size=square_hd",
    metrics: [
      { name: "总阅读量", value: "5.7万+" },
      { name: "参与人数", value: "21万+" },
      { name: "参与商家", value: "56家" },
    ],
    date: "2020",
  },
  {
    id: "3",
    title: "大信阳相亲会",
    category: "社交活动",
    description: "成功举办多届相亲会，线上报名单身青年超2000人，现场到场超12000人。",
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=dating%20event%20social%20gathering%20single%20people%20meeting%20event%20xinyang&image_size=square_hd",
    metrics: [
      { name: "线上报名", value: "2000人+" },
      { name: "现场到场", value: "12000人+" },
      { name: "成功率", value: "超高" },
    ],
    date: "2015-2020",
  },
  {
    id: "4",
    title: "事件营销四部曲",
    category: "营销策划",
    description: "《北上广VS大信阳》《老城不老，信阳骄傲》等现象级事件营销，引发全城热议。",
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=viral%20marketing%20event%20social%20media%20campaign%20city%20pride%20xinyang%20china&image_size=square_hd",
    metrics: [
      { name: "推文点击", value: "4万次" },
      { name: "点赞", value: "3356次" },
      { name: "评论", value: "2000多条" },
    ],
    date: "2018-2020",
  },
];

export const news: NewsItem[] = [
  {
    id: "1",
    title: "大信阳吃货节圆满落幕",
    category: "活动新闻",
    summary: "2020年天润*大信阳优选美食节活动圆满成功，60个品牌参与，全城关注！",
    content: "本次吃货节活动，大信阳动用全平台推广资源及70万+粉丝群体主导造节，以美食牵动消费，塑造美食行业营销新模式，通过联动全城优质餐饮商户以全城普惠的形式塑造节日气氛，在短期内调动美食消费人群热情，并持续产生共鸣。",
    date: "2020-12",
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=food%20festival%20success%20celebration%20crowd%20of%20happy%20people%20xinyang&image_size=square_hd",
  },
  {
    id: "2",
    title: "大信阳抖音粉丝突破20万",
    category: "平台新闻",
    summary: "大信阳抖音大号粉丝突破20万，成为信阳本地最具影响力的短视频平台。",
    content: "大信阳抖音作为信阳独家做抖音运营的团队，经过持续努力，粉丝量突破20万大关！我们将继续为信阳市民提供优质的短视频内容，展示信阳的美好形象。",
    date: "2020-08",
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=douyin%20social%20media%20success%20celebration%20mobile%20phone%20with%20app&image_size=square_hd",
  },
  {
    id: "3",
    title: "爱心冰箱公益活动温暖信阳",
    category: "公益活动",
    summary: "大信阳发起爱心冰箱公益活动，为信阳环卫工人、交警、快递小哥免费送上夏日清凉。",
    content: "大信阳发起的爱心冰箱公益活动，为在炎炎夏日工作的环卫工人、交警、快递小哥等户外工作者免费提供清凉饮品，传递爱心，温暖信阳。同时还举办了2018丢包大作战，增强全民环保意识。",
    date: "2018-07",
    image: "https://console.enterprise.trae.cn/api/ide/v1/text_to_image?prompt=charity%20event%20volunteer%20giving%20water%20to%20workers%20community%20service&image_size=square_hd",
  },
];
