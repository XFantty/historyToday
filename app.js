// 历史上的今天 - 主逻辑

// 内嵌历史事件数据（国内可访问）
const EVENTS_DATA = {
  "01-01": [
    {"year": "1949", "text": "中华人民共和国成立，毛泽东在北京天安门城楼上宣布中华人民共和国中央人民政府成立。", "category": "中国历史"},
    {"year": "1863", "text": "美国总统林肯正式签署《解放奴隶宣言》。", "category": "美国历史"},
    {"year": "1804", "text": "法国颁布《拿破仑法典》。", "category": "法国历史"},
    {"year": "1959", "text": "古巴革命胜利，卡斯特罗成为古巴领导人。", "category": "拉美历史"},
    {"year": "1985", "text": "中国开始发行信用卡。", "category": "中国经济"},
    {"year": "2023", "text": "中国新冠病毒感染实施乙类乙管。", "category": "中国抗疫"}
  ],
  "01-15": [
    {"year": "1929", "text": "美国著名飞行员林德伯格成功完成人类首次单独不着陆飞跃大西洋。", "category": "航空历史"},
    {"year": "2001", "text": "Windows XP操作系统正式发布。", "category": "科技历史"},
    {"year": "1759", "text": "英国著名诗人弥尔顿逝世。", "category": "文学历史"}
  ],
  "03-08": [
    {"year": "1910", "text": "三八国际妇女节正式设立。", "category": "国际节日"},
    {"year": "2023", "text": "中国女排获得2023年世界女排联赛冠军。", "category": "中国体育"}
  ],
  "04-01": [
    {"year": "1950", "text": "中国开始进行第一次全国人口普查。", "category": "中国历史"},
    {"year": "2002", "text": "博鳌亚洲论坛在海南博鳌正式成立。", "category": "中国外交"},
    {"year": "2018", "text": "中国对原产于美国的部分进口商品加征关税。", "category": "中美贸易"}
  ],
  "05-04": [
    {"year": "1919", "text": "五四运动爆发，中国青年走上街头抗议巴黎和会上列强将德国在山东的权益转让给日本。", "category": "中国历史"},
    {"year": "1949", "text": "中国五四青年节正式设立。", "category": "中国节日"}
  ],
  "06-01": [
    {"year": "1951", "text": "国际儿童节正式设立。", "category": "国际节日"},
    {"year": "2015", "text": "中国全面放开二孩政策。", "category": "中国政策"},
    {"year": "2021", "text": "中国实施三孩政策。", "category": "中国政策"}
  ],
  "06-15": [
    {"year": "1775", "text": "美国独立战争：邦克山战役爆发。", "category": "美国历史"},
    {"year": "1944", "text": "第二次世界大战：诺曼底登陆战役开始。", "category": "二战历史"},
    {"year": "1215", "text": "英国《大宪章》签署。", "category": "英国历史"},
    {"year": "1946", "text": "联合国正式成立。", "category": "国际组织"},
    {"year": "1954", "text": "美国最高法院判决公立学校种族隔离违宪。", "category": "美国历史"},
    {"year": "2007", "text": "中国端午节被列入国家级非物质文化遗产名录。", "category": "中国文化"},
    {"year": "2015", "text": "中国成功发射第二十五颗北斗导航卫星。", "category": "中国航天"},
    {"year": "2020", "text": "中印边境加勒万河谷冲突，印军非法越界挑衅。", "category": "中国军事"},
    {"year": "2022", "text": "中国第三艘航空母舰福建舰下水命名。", "category": "中国军事"},
    {"year": "2024", "text": "嫦娥六号探测器成功从月球背面采样返回地球。", "category": "中国航天"}
  ],
  "06-20": [
    {"year": "1969", "text": "美国微软公司成立。", "category": "科技历史"},
    {"year": "2003", "text": "世界上第一个数字人诞生。", "category": "科技历史"}
  ],
  "07-01": [
    {"year": "1921", "text": "中国共产党成立。", "category": "中国历史"},
    {"year": "1997", "text": "香港回归祖国。", "category": "中国历史"},
    {"year": "2006", "text": "中国全面取消农业税。", "category": "中国政策"},
    {"year": "2021", "text": "中国共产党成立100周年。", "category": "中国历史"}
  ],
  "07-07": [
    {"year": "1937", "text": "七七事变爆发，日本全面侵华战争开始。", "category": "中国历史"}
  ],
  "08-01": [
    {"year": "1927", "text": "南昌起义爆发，中国人民解放军诞生。", "category": "中国历史"},
    {"year": "1949", "text": "中国人民解放军建军节正式设立。", "category": "中国节日"}
  ],
  "09-03": [
    {"year": "1945", "text": "中国人民抗日战争胜利纪念日。", "category": "中国历史"},
    {"year": "1945", "text": "日本签署无条件投降书，第二次世界大战结束。", "category": "世界历史"}
  ],
  "09-18": [
    {"year": "1931", "text": "九一八事变，日本关东军炸毁南满铁路柳条湖段，嫁祸中国军队，开始侵华战争。", "category": "中国历史"}
  ],
  "10-01": [
    {"year": "1949", "text": "中华人民共和国成立。", "category": "中国历史"},
    {"year": "2019", "text": "新中国成立70周年阅兵式在北京天安门广场举行。", "category": "中国历史"},
    {"year": "2023", "text": "新中国成立74周年。", "category": "中国历史"}
  ],
  "10-24": [
    {"year": "1945", "text": "联合国正式成立。", "category": "国际组织"},
    {"year": "2018", "text": "港珠澳大桥正式开通运营。", "category": "中国基建"}
  ],
  "11-11": [
    {"year": "1918", "text": "第一次世界大战结束。", "category": "世界历史"},
    {"year": "2019", "text": "中国人民解放军空军成立70周年。", "category": "中国军事"}
  ],
  "11-12": [
    {"year": "2019", "text": "习近平主席出席空军成立70周年航展。", "category": "中国军事"}
  ],
  "12-13": [
    {"year": "1937", "text": "南京大屠杀开始，持续约六周。", "category": "中国历史"},
    {"year": "2014", "text": "中国设立南京大屠杀死难者国家公祭日。", "category": "中国节日"}
  ],
  "12-18": [
    {"year": "1978", "text": "中国共产党十一届三中全会召开，开启改革开放新时期。", "category": "中国历史"}
  ],
  "12-26": [
    {"year": "1893", "text": "毛泽东诞辰。", "category": "中国历史"},
    {"year": "1976", "text": "毛泽东逝世。", "category": "中国历史"}
  ]
};

class TodayInHistory {
  constructor() {
    this.currentDate = new Date();
    this.events = [];
    this.currentPage = 1;
    this.pageSize = 5; // 每页显示5条
    this.calendarDate = new Date();
    this.init();
  }

  init() {
    // DOM 元素绑定
    this.dateInput = document.getElementById('dateInput');
    this.eventsContainer = document.getElementById('eventsContainer');
    this.paginationContainer = document.getElementById('paginationContainer');
    this.prevDayBtn = document.getElementById('prevDay');
    this.nextDayBtn = document.getElementById('nextDay');
    this.calendarPanel = document.getElementById('calendarPanel');

    // 初始化日期显示
    this.updateDateInput();

    // 绑定事件
    this.bindEvents();

    // 加载今日数据
    this.loadEvents();
  }

  bindEvents() {
    // 日期输入点击 → 显示日历
    this.dateInput.addEventListener('click', (e) => {
      e.stopPropagation();
      this.showCalendar();
    });

    // 左右切换前一天/后一天
    this.prevDayBtn.addEventListener('click', () => {
      this.changeDay(-1);
    });

    this.nextDayBtn.addEventListener('click', () => {
      this.changeDay(1);
    });

    // 点击空白处关闭日历
    document.addEventListener('click', (e) => {
      if (!this.calendarPanel.contains(e.target) && e.target !== this.dateInput) {
        this.hideCalendar();
      }
    });
  }

  // ==================== 切换前一天/后一天 ====================
  changeDay(direction) {
    this.currentDate.setDate(this.currentDate.getDate() + direction);
    this.currentPage = 1; // 重置到第一页
    this.updateDateInput();
    this.loadEvents();
  }

  // ==================== 获取事件 ====================
  loadEvents() {
    // 显示骨架屏
    this.showSkeletons();

    const month = String(this.currentDate.getMonth() + 1).padStart(2, '0');
    const day = String(this.currentDate.getDate()).padStart(2, '0');
    const dateKey = `${month}-${day}`;

    // 从内嵌数据获取事件
    this.events = EVENTS_DATA[dateKey] || [];

    // 延迟显示，模拟加载效果
    setTimeout(() => {
      this.render();
    }, 300);
  }

  // ==================== 渲染 ====================
  render() {
    if (this.events.length === 0) {
      this.showEmpty();
      return;
    }

    // 计算当前页的事件
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    const eventsToShow = this.events.slice(startIndex, endIndex);

    this.eventsContainer.innerHTML = eventsToShow.map(event => this.createEventCard(event)).join('');

    // 渲染分页器
    this.renderPagination();

    // 绑定卡片点击事件
    this.bindCardEvents();
  }

  createEventCard(event) {
    const year = event.year || '未知';
    const text = event.text || '暂无描述';
    const category = event.category || '历史事件';

    // 从描述中提取关键名词作为百科词条
    // 去掉句号、逗号等，取前几个关键词
    const keywords = text.replace(/[，。！？、：；""''（）]/g, ' ').split(' ').filter(w => w.length > 2);
    const mainKeyword = keywords[0] || text.substring(0, 10);
    const encodedKeyword = encodeURIComponent(mainKeyword);

    // 百度百科直接词条（如果词条不存在会显示搜索页）
    const baikeUrl = `https://baike.baidu.com/item/${encodedKeyword}`;
    // 维基百科备用
    const wikiUrl = `https://zh.wikipedia.org/wiki/${encodedKeyword}`;

    return `
      <article class="event-card">
        <div class="event-year">📌 ${year}</div>
        <div class="event-title">${text}</div>
        <div class="event-meta">
          <span class="event-category">🏷️ ${category}</span>
          <a href="${baikeUrl}" target="_blank" class="event-link" onclick="event.stopPropagation();">📖 百度百科</a>
        </div>
      </article>
    `;
  }

  renderPagination() {
    const totalPages = Math.ceil(this.events.length / this.pageSize);

    if (totalPages <= 1) {
      this.paginationContainer.innerHTML = '';
      return;
    }

    let paginationHTML = '<div class="pagination">';

    // 上一页按钮
    paginationHTML += `
      <button class="pagination-btn" data-page="prev" ${this.currentPage === 1 ? 'disabled' : ''}>
        ${this.currentPage === 1 ? '◀' : '◀'}
      </button>
    `;

    // 页码按钮
    for (let i = 1; i <= totalPages; i++) {
      paginationHTML += `
        <button class="pagination-btn ${this.currentPage === i ? 'active' : ''}" data-page="${i}">
          ${i}
        </button>
      `;
    }

    // 下一页按钮
    paginationHTML += `
      <button class="pagination-btn" data-page="next" ${this.currentPage === totalPages ? 'disabled' : ''}>
        ${this.currentPage === totalPages ? '▶' : '▶'}
      </button>
    `;

    paginationHTML += '</div>';

    // 分页信息
    paginationHTML += `<div class="pagination-info">共 ${this.events.length} 条事件，第 ${this.currentPage}/${totalPages} 页</div>`;

    this.paginationContainer.innerHTML = paginationHTML;

    // 绑定分页按钮点击
    this.paginationContainer.querySelectorAll('.pagination-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const page = btn.dataset.page;

        if (page === 'prev' && this.currentPage > 1) {
          this.currentPage--;
          this.render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (page === 'next' && this.currentPage < totalPages) {
          this.currentPage++;
          this.render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (!isNaN(page)) {
          this.currentPage = parseInt(page);
          this.render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  showSkeletons() {
    this.eventsContainer.innerHTML = Array(2).fill(0).map(() =>
      '<div class="skeleton skeleton-card"></div>'
    ).join('');
  }

  showEmpty() {
    this.eventsContainer.innerHTML = `
      <div class="empty-state">
        <h3>📭 这一天没有记录到重大历史事件</h3>
        <p>试试选择其他日期吧</p>
      </div>
    `;
    this.paginationContainer.innerHTML = '';
  }

  showError(message) {
    this.eventsContainer.innerHTML = `
      <div class="error-message">
        <h3>⚠️ 出错了</h3>
        <p>${message}</p>
        <button onclick="location.reload()" class="load-more-btn" style="margin-top: 16px;">重新加载</button>
      </div>
    `;
    this.paginationContainer.innerHTML = '';
  }

  // ==================== 日历弹窗 ====================
  showCalendar() {
    // 初始化日历日期为当前选中的日期
    this.calendarDate = new Date(this.currentDate);

    // 移除已存在的遮罩
    const existingOverlay = document.querySelector('.calendar-overlay');
    if (existingOverlay) existingOverlay.remove();

    // 创建遮罩层
    const overlay = document.createElement('div');
    overlay.className = 'calendar-overlay';
    overlay.addEventListener('click', () => this.hideCalendar());
    document.body.appendChild(overlay);

    // 更新日历显示当月
    this.renderCalendar();
    this.calendarPanel.classList.remove('hidden');
  }

  hideCalendar() {
    const overlay = document.querySelector('.calendar-overlay');
    if (overlay) overlay.remove();
    this.calendarPanel.classList.add('hidden');
  }

  renderCalendar() {
    const year = this.calendarDate.getFullYear();
    const month = this.calendarDate.getMonth();

    const monthNames = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
    this.calendarPanel.innerHTML = `
      <div class="calendar-header">
        <button class="calendar-nav-btn" id="calPrevMonth">◀</button>
        <span class="calendar-title">${year}年 ${monthNames[month]}</span>
        <button class="calendar-nav-btn" id="calNextMonth">▶</button>
      </div>
      <div class="calendar-grid">
        <div class="calendar-weekday">日</div>
        <div class="calendar-weekday">一</div>
        <div class="calendar-weekday">二</div>
        <div class="calendar-weekday">三</div>
        <div class="calendar-weekday">四</div>
        <div class="calendar-weekday">五</div>
        <div class="calendar-weekday">六</div>
      </div>
      <div class="calendar-days" id="calendarDays"></div>
    `;

    // 绑定月份切换
    const prevMonthBtn = document.getElementById('calPrevMonth');
    const nextMonthBtn = document.getElementById('calNextMonth');

    if (prevMonthBtn) {
      prevMonthBtn.onclick = (e) => {
        e.stopPropagation();
        this.calendarDate.setMonth(this.calendarDate.getMonth() - 1);
        this.renderCalendar();
      };
    }

    if (nextMonthBtn) {
      nextMonthBtn.onclick = (e) => {
        e.stopPropagation();
        this.calendarDate.setMonth(this.calendarDate.getMonth() + 1);
        this.renderCalendar();
      };
    }

    // 渲染日期
    this.renderCalendarDays();
  }

  renderCalendarDays() {
    const year = this.calendarDate.getFullYear();
    const month = this.calendarDate.getMonth();
    const today = new Date();

    // 获取当月第一天是星期几
    const firstDay = new Date(year, month, 1).getDay();
    // 获取当月天数
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let html = '';

    // 上月剩余天数
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      html += `<div class="calendar-day other-month disabled">${prevMonthDays - i}</div>`;
    }

    // 当月天数
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;
      const isSelected = this.currentDate.getFullYear() === year && this.currentDate.getMonth() === month && this.currentDate.getDate() === d;

      html += `<div class="calendar-day${isToday ? ' today' : ''}${isSelected ? ' selected' : ''}" data-day="${d}">${d}</div>`;
    }

    // 下月天数（补齐到7的倍数）
    const remaining = (7 - ((firstDay + daysInMonth) % 7)) % 7;
    for (let d = 1; d <= remaining; d++) {
      html += `<div class="calendar-day other-month disabled">${d}</div>`;
    }

    const daysContainer = document.getElementById('calendarDays');
    if (daysContainer) {
      daysContainer.innerHTML = html;

      // 绑定日期点击
      daysContainer.querySelectorAll('.calendar-day:not(.disabled):not(.other-month)').forEach(day => {
        day.onclick = (e) => {
          e.stopPropagation();
          const dayNum = parseInt(day.dataset.day);
          this.selectDate(dayNum);
        };
      });
    }
  }

  selectDate(day) {
    this.currentDate = new Date(this.calendarDate.getFullYear(), this.calendarDate.getMonth(), day);
    this.currentPage = 1; // 重置到第一页
    this.updateDateInput();
    this.hideCalendar();
    this.loadEvents();
  }

  updateDateInput() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth() + 1;
    const day = this.currentDate.getDate();
    this.dateInput.value = `${year}年 ${month}月 ${day}日`;
  }

  // ==================== 卡片点击 ====================
  bindCardEvents() {
    document.querySelectorAll('.event-card').forEach(card => {
      card.addEventListener('click', () => {
        // 预留跳转功能
      });
    });
  }
}

// 页面加载后初始化
document.addEventListener('DOMContentLoaded', () => {
  new TodayInHistory();
});