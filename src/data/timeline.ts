export type TimelineEra = {
  id: string;
  label: string;
};

export type TimelineEvent = {
  id: string;
  era: string;
  time: string;
  title: string;
  location: string;
  summary: string;
  confidence: 'confirmed' | 'fragment' | 'unverified' | 'sealed';
  related?: string[];
};

export const eras: TimelineEra[] = [
  { id: 'all', label: '全部记录' },
  { id: 'prehistory', label: '前史' },
  { id: 'europe', label: '欧洲线' },
  { id: 'china', label: '中国卷' },
  { id: 'arg', label: '现实层 / ARG' }
];

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'evt-demo-01',
    era: 'prehistory',
    time: '时间待校订',
    title: '早期规则与计数异常',
    location: '待导入旧稿',
    summary: '计数和早期规则的时间点还没校订。等设定稿导入后，再补具体章节和出处。',
    confidence: 'fragment',
    related: ['ML-RULE-001']
  },
  {
    id: 'evt-demo-02',
    era: 'europe',
    time: '第零天至第七天',
    title: '欧洲线七日记录',
    location: '欧洲线',
    summary: '第零天到第七天。按天整理地点移动、通话、网页线索和角色视角。',
    confidence: 'confirmed',
    related: ['STORY-EU-000']
  },
  {
    id: 'evt-demo-03',
    era: 'china',
    time: '元年至胜利日',
    title: '中国卷七篇规划',
    location: '中国线',
    summary: '望海、开刃、长夜、地火、断线、东归、数名。已有正文和只有大纲的篇目分开标。',
    confidence: 'fragment',
    related: ['STORY-CN-INDEX']
  },
  {
    id: 'evt-demo-04',
    era: 'arg',
    time: '现实层',
    title: '伪官网、爬楼路径与多城锚点',
    location: '互联网 / 多城',
    summary: '伪官网、源码线索、现实坐标和多城锚点。这里只放能公开的调查进度。',
    confidence: 'unverified',
    related: ['ARG-WEB-001']
  }
];
