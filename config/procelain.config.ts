// 瓷器网站配置文件
export const SITE_CONFIG = {
  name: "御鸿霖瓷器",
  nameEn: "Yu Hong Lin Porcelain",
  description: "传承千年瓷艺之美，每一件都是艺术珍品",
  slogan: "千年瓷韵 · 匠心传承",
  contact: {
    phone: "400-XXX-XXXX",
    email: "contact@yuhonglin.com",
    wechat: "yuhonglin_porcelain",
    address: "江西省景德镇市珠山区瓷都大道XXX号"
  }
};

// 瓷器类型分类
export const PORCELAIN_TYPES = [
  { 
    id: "qinghua", 
    name: "青花瓷", 
    nameEn: "Blue and White Porcelain",
    description: "以钴料在瓷胎上绘画，釉下彩瓷的代表",
    icon: "🔵"
  },
  { 
    id: "fencai", 
    name: "粉彩瓷", 
    nameEn: "Famille Rose Porcelain",
    description: "色彩柔和，画面细腻，清代宫廷御用瓷",
    icon: "🌸"
  },
  { 
    id: "yoüxiacai", 
    name: "釉下彩", 
    nameEn: "Underglaze Porcelain",
    description: "釉下彩绘，色彩永不褪色",
    icon: "🎨"
  },
  { 
    id: "yoüshangcai", 
    name: "釉上彩", 
    nameEn: "Overglaze Porcelain",
    description: "釉面绘制，色彩丰富绚丽",
    icon: "✨"
  },
  { 
    id: "doucai", 
    name: "斗彩瓷", 
    nameEn: "Doucai Porcelain",
    description: "釉下青花与釉上彩结合，色彩斗艳",
    icon: "🎭"
  },
  { 
    id: "jise", 
    name: "祭色瓷", 
    nameEn: "Monochrome Porcelain",
    description: "单色釉瓷，简约而高雅",
    icon: "⚪"
  }
];

// 产品分类
export const PRODUCT_CATEGORIES = [
  { id: "chaju", name: "茶具系列", icon: "🍵", description: "品茗论道，茶器雅集" },
  { id: "huaping", name: "花瓶摆件", icon: "🏺", description: "居室雅器，艺术点缀" },
  { id: "canju", name: "餐具套装", icon: "🍽️", description: "精致餐瓷，品味生活" },
  { id: "wenwan", name: "文玩把件", icon: "🎋", description: "文人雅玩，掌中珍品" },
  { id: "baijiu", name: "酒具系列", icon: "🍶", description: "把酒言欢，器有灵犀" },
  { id: "xianglu", name: "香炉香插", icon: "🔥", description: "焚香静心，禅意空间" },
  { id: "bitan", name: "笔筒笔洗", icon: "🖋️", description: "文房四宝，书斋清供" },
  { id: "gudong", name: "古董臻品", icon: "👑", description: "传世珍藏，历史瑰宝" }
];

// 朝代风格
export const DYNASTY_STYLES = [
  { id: "tang", name: "唐代风格", period: "618-907年" },
  { id: "song", name: "宋代风格", period: "960-1279年" },
  { id: "yuan", name: "元代风格", period: "1271-1368年" },
  { id: "ming", name: "明代风格", period: "1368-1644年" },
  { id: "qing", name: "清代风格", period: "1644-1912年" },
  { id: "republic", name: "民国风格", period: "1912-1949年" },
  { id: "modern", name: "现代创新", period: "当代" }
];

// 纹饰图案
export const PATTERNS = [
  { id: "longwen", name: "龙纹", description: "尊贵威严，皇家象征" },
  { id: "fengwen", name: "凤纹", description: "吉祥美好，高贵典雅" },
  { id: "huaniao", name: "花鸟", description: "自然生机，诗意栖居" },
  { id: "shanshui", name: "山水", description: "意境深远，文人情怀" },
  { id: "renwu", name: "人物", description: "世俗百态，故事传承" },
  { id: "jixiang", name: "吉祥纹", description: "福禄寿喜，美好寓意" },
  { id: "jihe", name: "几何纹", description: "简约现代，时尚典雅" }
];

// 工艺技法
export const TECHNIQUES = [
  "手工拉坯",
  "手绘",
  "釉下彩绘",
  "釉上彩绘",
  "描金",
  "镂空雕刻",
  "浮雕",
  "贴花",
  "刻花",
  "剔花",
  "印花",
  "窑变"
];

// 材质类型
export const MATERIALS = [
  "景德镇高岭土",
  "景德镇瓷石",
  "优质瓷土",
  "骨瓷",
  "青瓷",
  "白瓷",
  "黑瓷"
];

// 价格区间（用于筛选）
export const PRICE_RANGES = [
  { id: "under500", label: "500元以下", min: 0, max: 500 },
  { id: "500to1000", label: "500-1000元", min: 500, max: 1000 },
  { id: "1000to3000", label: "1000-3000元", min: 1000, max: 3000 },
  { id: "3000to5000", label: "3000-5000元", min: 3000, max: 5000 },
  { id: "5000to10000", label: "5000-10000元", min: 5000, max: 10000 },
  { id: "above10000", label: "10000元以上", min: 10000, max: Infinity }
];

// 导航菜单
export const NAV_MENU = [
  { name: "首页", href: "/" },
  { name: "产品展示", href: "/products" },
  { name: "精品推荐", href: "/featured" },
  { name: "古董臻品", href: "/antiques" },
  { name: "定制服务", href: "/custom" },
  { name: "瓷艺文化", href: "/culture" },
  { name: "关于我们", href: "/about" }
];

// Toast 提示文案
export const TOAST_MESSAGES = {
  addToCart: "已添加到购物车",
  removeFromCart: "已从购物车移除",
  updateQuantity: "数量已更新",
  loginRequired: "请先登录",
  orderSuccess: "订单提交成功",
  orderFailed: "订单提交失败，请重试",
  copySuccess: "复制成功",
  copyFailed: "复制失败"
};

// SEO 关键词
export const SEO_KEYWORDS = [
  "景德镇瓷器",
  "青花瓷",
  "粉彩瓷",
  "釉下彩",
  "中国瓷器",
  "陶瓷艺术",
  "茶具",
  "瓷器花瓶",
  "古董瓷器",
  "定制瓷器",
  "御鸿霖瓷器"
];