// 词汇数据库 - 主题到词汇的映射
const vocabularyDatabase = {
  "超市": {
    core: ["shōu yín yuán 收银员", "huò jià 货架", "gòu wù chē 购物车"],
    items: ["píng guǒ 苹果", "niú nǎi 牛奶", "miàn bāo 面包", "jī dàn 鸡蛋", "shū cài 蔬菜", "shuǐ guǒ 水果", "yǐn liào 饮料", "líng shí 零食"],
    environment: ["chū kǒu 出口", "rù kǒu 入口", "dēng 灯", "zhǐ shì pái 指示牌", "tuī chē 推车", "shōu yín tái 收银台"]
  },

  "医院": {
    core: ["yī shēng 医生", "hù shi 护士", "bìng rén 病人"],
    items: ["tīng zhěn qì 听诊器", "zhēn tǒng 针筒", "yào 药", "bēi zi 杯子", "wēn dù jì 温度计", "bìng chuáng 病床", "lún yǐ 轮椅", "kǒu zhào 口罩"],
    environment: ["guà hào chù 挂号处", "jí zhěn shì 急诊室", "mén 门", "chuāng 窗", "zhǐ shì pái 指示牌", "děng hòu qū 等候区"]
  },

  "公园": {
    core: ["xiǎo péng you 小朋友", "jiā zhǎng 家长", "huá tī 滑梯"],
    items: ["qiū qiān 秋千", "shā zi 沙子", "pí qiú 皮球", "fēng zheng 风筝", "zì xíng chē 自行车", "cháng yǐ 长椅", "lā jī tǒng 垃圾桶", "shuǐ hú 水壶"],
    environment: ["cǎo dì 草地", "shù 树", "huā 花", "hú 湖", "xiǎo lù 小路", "lù dēng 路灯"]
  },

  "学校": {
    core: ["lǎo shī 老师", "xué sheng 学生", "hēi bǎn 黑板"],
    items: ["kè zhuō 课桌", "yǐ zi 椅子", "shū 书", "bǐ 笔", "běn zi 本子", "shū bāo 书包", "wén jù hé 文具盒", "fěn bǐ 粉笔"],
    environment: ["jiào shì 教室", "cāo chǎng 操场", "tú shū guǎn 图书馆", "mén 门", "chuāng hu 窗户", "shí zhōng 时钟"]
  },

  "动物园": {
    core: ["sì yǎng yuán 饲养员", "yóu kè 游客", "dà mén 大门"],
    items: ["shī zi 狮子", "lǎo hǔ 老虎", "dà xiàng 大象", "hóu zi 猴子", "xióng māo 熊猫", "cháng jǐng lù 长颈鹿", "bān mǎ 斑马", "niǎo 鸟"],
    environment: ["lóng zi 笼子", "zhǐ shì pái 指示牌", "xiǎo lù 小路", "shù 树", "chí táng 池塘", "xiū xí qū 休息区"]
  },

  "餐厅": {
    core: ["chú shī 厨师", "fú wù yuán 服务员", "gù kè 顾客"],
    items: ["cài dān 菜单", "pán zi 盘子", "wǎn 碗", "kuài zi 筷子", "sháo zi 勺子", "bēi zi 杯子", "cān jīn 餐巾", "shí wù 食物"],
    environment: ["cān zhuō 餐桌", "yǐ zi 椅子", "chú fáng 厨房", "mén 门", "dēng 灯", "zhuāng shì 装饰"]
  },

  "图书馆": {
    core: ["guǎn lǐ yuán 管理员", "dú zhě 读者", "shū jià 书架"],
    items: ["shū 书", "zá zhì 杂志", "bào zhǐ 报纸", "diàn nǎo 电脑", "zhuō zi 桌子", "yǐ zi 椅子", "tái dēng 台灯", "shū qiān 书签"],
    environment: ["yuè lǎn shì 阅览室", "jiè shū chù 借书处", "ān jìng biāo zhì 安静标志", "mén 门", "chuāng 窗", "shí zhōng 时钟"]
  },

  "海滩": {
    core: ["yóu kè 游客", "jiù shēng yuán 救生员", "hǎi làng 海浪"],
    items: ["shā zi 沙子", "bèi ké 贝壳", "yǒng yī 泳衣", "yǒng quān 泳圈", "shā tān qiú 沙滩球", "tài yáng sǎn 太阳伞", "shuǐ tǒng 水桶", "chǎn zi 铲子"],
    environment: ["dà hǎi 大海", "shā tān 沙滩", "tiān kōng 天空", "tài yáng 太阳", "yún 云", "chuán 船"]
  },

  "农场": {
    core: ["nóng mín 农民", "dòng wù 动物", "gǔ cāng 谷仓"],
    items: ["niú 牛", "yáng 羊", "jī 鸡", "zhū 猪", "mǎ 马", "tú zi 兔子", "gǒu 狗", "māo 猫"],
    environment: ["tián dì 田地", "lí ba 篱笆", "shù 树", "cǎo 草", "shuǐ jǐng 水井", "fáng zi 房子"]
  },

  "家庭": {
    core: ["bà ba 爸爸", "mā ma 妈妈", "hái zi 孩子"],
    items: ["shā fā 沙发", "diàn shì 电视", "zhuō zi 桌子", "yǐ zi 椅子", "chuáng 床", "bīng xiāng 冰箱", "xǐ yī jī 洗衣机", "kōng tiáo 空调"],
    environment: ["kè tīng 客厅", "wò shì 卧室", "chú fáng 厨房", "wèi shēng jiān 卫生间", "mén 门", "chuāng hu 窗户"]
  },

  "交通": {
    core: ["sī jī 司机", "chéng kè 乘客", "hóng lǜ dēng 红绿灯"],
    items: ["qì chē 汽车", "gōng jiāo chē 公交车", "chū zū chē 出租车", "zì xíng chē 自行车", "mó tuō chē 摩托车", "huǒ chē 火车", "fēi jī 飞机", "chuán 船"],
    environment: ["mǎ lù 马路", "rén xíng dào 人行道", "zhàn pái 站牌", "zhǐ shì pái 指示牌", "qiáo 桥", "suì dào 隧道"]
  },

  "季节": {
    core: ["chūn tiān 春天", "xià tiān 夏天", "qiū tiān 秋天", "dōng tiān 冬天"],
    items: ["tài yáng 太阳", "yǔ 雨", "xuě 雪", "fēng 风", "yún 云", "cǎi hóng 彩虹", "shù yè 树叶", "huā 花"],
    environment: ["tiān kōng 天空", "shù 树", "cǎo dì 草地", "shān 山", "hé 河", "gōng yuán 公园"]
  }
};

// 获取主题的词汇列表
function getVocabularyByTheme(theme) {
  return vocabularyDatabase[theme] || null;
}

// 获取所有可用主题
function getAllThemes() {
  return Object.keys(vocabularyDatabase);
}

// 格式化词汇为显示用的数组
function formatVocabulary(vocabObj) {
  if (!vocabObj) return [];
  return [
    ...vocabObj.core,
    ...vocabObj.items,
    ...vocabObj.environment
  ];
}
