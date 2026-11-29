// bitelang 교육과정 — 영어 · 면접
// 문장 id는 한 번 배포하면 바꾸지 않는다 (학습 기록이 id에 붙어 있음)
// keyPhrase는 text 안에 글자 그대로 있어야 한다
window.BITELANG_COURSES = window.BITELANG_COURSES || {};
window.BITELANG_COURSES['en-interview'] = {
  lang: 'en',
  track: 'interview',
  levels: {
    // =====================================================
    // 초급 — 기본 질문에 또박또박 답하기
    // =====================================================
    beginner: [
      // ----- 1주: 기본 소개 -----
      { day: 1, week: 1, weekTitle: '기본 소개', title: '면접 시작 인사', sentences: [
        { id: 'en-in-b-01-1', text: 'Good morning. Thank you for having me today.', reading: '', ko: '안녕하세요. 오늘 이 자리에 불러 주셔서 감사합니다.', keyPhrase: 'Thank you for having me', altAnswers: [], tip: '면접장에 들어가 앉으며 하는 기본 인사입니다.' },
        { id: 'en-in-b-01-2', text: "It's nice to meet you in person.", reading: '', ko: '직접 뵙게 되어 반갑습니다.', keyPhrase: 'meet you in person', altAnswers: [], tip: '전화·화상 면접 뒤 대면 면접일 때 특히 좋습니다.' },
        { id: 'en-in-b-01-3', text: "I'm doing well, thank you for asking.", reading: '', ko: '잘 지내고 있습니다. 물어봐 주셔서 감사합니다.', keyPhrase: 'thank you for asking', altAnswers: ['thanks for asking'], tip: '"How are you?"에 대한 정중한 대답입니다.' },
        { id: 'en-in-b-01-4', text: "I'm a little nervous, but I'm excited to be here.", reading: '', ko: '조금 긴장되지만 이 자리에 오게 되어 설렙니다.', keyPhrase: 'excited to be here', altAnswers: [], tip: '긴장을 솔직히 말하되 긍정적으로 마무리합니다.' },
        { id: 'en-in-b-01-5', text: 'Yes, I found the office easily. Thank you.', reading: '', ko: '네, 사무실은 쉽게 찾았습니다. 감사합니다.', keyPhrase: 'found the office easily', altAnswers: [], tip: '면접관의 가벼운 질문에는 짧고 밝게 답합니다.' }
      ] },
      { day: 2, week: 1, weekTitle: '기본 소개', title: '자기소개 (이름·학력)', sentences: [
        { id: 'en-in-b-02-1', text: "My name is Jiwon Kim, and I'm from Seoul.", reading: '', ko: '제 이름은 김지원이고 서울 출신입니다.', keyPhrase: 'My name is', altAnswers: [], tip: '자기소개의 첫 문장입니다. 이름은 또박또박 말하세요.' },
        { id: 'en-in-b-02-2', text: 'I graduated in 2023 with a degree in economics.', reading: '', ko: '2023년에 경제학 학위를 받고 졸업했습니다.', keyPhrase: 'a degree in', altAnswers: [], tip: 'a degree in + 전공 = ~ 학위.' },
        { id: 'en-in-b-02-3', text: 'I majored in computer science.', reading: '', ko: '저는 컴퓨터 공학을 전공했습니다.', keyPhrase: 'majored in', altAnswers: [], tip: 'major in + 전공. in을 빠뜨리지 마세요.' },
        { id: 'en-in-b-02-4', text: "I'm currently working as a marketing assistant.", reading: '', ko: '현재 마케팅 어시스턴트로 일하고 있습니다.', keyPhrase: 'working as', altAnswers: [], tip: 'work as + 직무 = ~로 일하다.' },
        { id: 'en-in-b-02-5', text: 'In my free time, I like to read and go hiking.', reading: '', ko: '여가 시간에는 독서와 등산을 좋아합니다.', keyPhrase: 'In my free time', altAnswers: ['In my spare time'], tip: '자기소개 끝에 취미를 한 줄 넣으면 인상이 부드러워집니다.' }
      ] },
      { day: 3, week: 1, weekTitle: '기본 소개', title: '경력 간단 소개', sentences: [
        { id: 'en-in-b-03-1', text: 'I have three years of experience in sales.', reading: '', ko: '영업 분야에서 3년 경력이 있습니다.', keyPhrase: 'years of experience in', altAnswers: [], tip: '경력은 숫자로 먼저 말하면 명확합니다.' },
        { id: 'en-in-b-03-2', text: 'I worked at a small IT company for two years.', reading: '', ko: '작은 IT 회사에서 2년 동안 일했습니다.', keyPhrase: 'worked at', altAnswers: ['worked for'], tip: '회사 앞에는 at 또는 for를 씁니다.' },
        { id: 'en-in-b-03-3', text: 'Before that, I did an internship at a bank.', reading: '', ko: '그전에는 은행에서 인턴을 했습니다.', keyPhrase: 'did an internship', altAnswers: [], tip: 'Before that으로 이전 경력을 이어서 말합니다.' },
        { id: 'en-in-b-03-4', text: 'My main job was to support customers by phone and email.', reading: '', ko: '주요 업무는 전화와 이메일로 고객을 지원하는 것이었습니다.', keyPhrase: 'My main job was to', altAnswers: [], tip: '맡았던 일을 한 문장으로 요약하는 표현입니다.' },
        { id: 'en-in-b-03-5', text: 'This would be my first full-time job.', reading: '', ko: '이번이 저의 첫 정규직 일자리가 됩니다.', keyPhrase: 'first full-time job', altAnswers: ['first full time job'], tip: '신입이라면 솔직하게 말하고 배우려는 의지를 덧붙이세요.' }
      ] },
      { day: 4, week: 1, weekTitle: '기본 소개', title: '내 성격의 장점', sentences: [
        { id: 'en-in-b-04-1', text: "I'm a hard worker and I always meet my deadlines.", reading: '', ko: '저는 열심히 일하고 항상 마감을 지킵니다.', keyPhrase: 'hard worker', altAnswers: [], tip: '장점 뒤에 근거(마감을 지킨다)를 붙이면 설득력이 생깁니다.' },
        { id: 'en-in-b-04-2', text: "I'm very organized and pay attention to details.", reading: '', ko: '저는 매우 체계적이고 세부 사항에 신경을 씁니다.', keyPhrase: 'pay attention to details', altAnswers: ['pay attention to detail'], tip: 'organized는 "정리를 잘하는, 체계적인"입니다.' },
        { id: 'en-in-b-04-3', text: "My friends say I'm a good listener.", reading: '', ko: '친구들은 제가 남의 말을 잘 들어 준다고 합니다.', keyPhrase: 'a good listener', altAnswers: [], tip: '다른 사람의 말을 빌려 장점을 말하면 덜 자랑처럼 들립니다.' },
        { id: 'en-in-b-04-4', text: 'I get along well with different kinds of people.', reading: '', ko: '다양한 사람들과 잘 어울립니다.', keyPhrase: 'get along well with', altAnswers: [], tip: 'get along with = ~와 사이좋게 지내다.' },
        { id: 'en-in-b-04-5', text: 'I stay calm when things get busy.', reading: '', ko: '일이 바빠져도 침착함을 유지합니다.', keyPhrase: 'stay calm', altAnswers: [], tip: '압박 속에서의 태도는 면접관이 좋아하는 장점입니다.' }
      ] },
      { day: 5, week: 1, weekTitle: '기본 소개', title: '취미·관심사', sentences: [
        { id: 'en-in-b-05-1', text: 'I enjoy playing soccer on weekends.', reading: '', ko: '주말에 축구하는 것을 즐깁니다.', keyPhrase: 'enjoy playing', altAnswers: [], tip: 'enjoy 뒤에는 동사ing가 옵니다.' },
        { id: 'en-in-b-05-2', text: "I've been learning to play the guitar for a year.", reading: '', ko: '1년째 기타를 배우고 있습니다.', keyPhrase: 'learning to play', altAnswers: [], tip: '꾸준히 하는 취미는 성실함을 보여 줍니다.' },
        { id: 'en-in-b-05-3', text: "I'm interested in new technology and apps.", reading: '', ko: '새로운 기술과 앱에 관심이 많습니다.', keyPhrase: 'interested in', altAnswers: [], tip: '지원 직무와 관련된 관심사를 말하면 더 좋습니다.' },
        { id: 'en-in-b-05-4', text: 'Running helps me relieve stress.', reading: '', ko: '달리기는 스트레스를 푸는 데 도움이 됩니다.', keyPhrase: 'relieve stress', altAnswers: [], tip: '스트레스 관리 방법을 물을 때도 쓸 수 있습니다.' },
        { id: 'en-in-b-05-5', text: 'I volunteer at a local animal shelter once a month.', reading: '', ko: '한 달에 한 번 동네 유기동물 보호소에서 봉사합니다.', keyPhrase: 'volunteer at', altAnswers: [], tip: '봉사 활동은 책임감과 공감 능력을 보여 줍니다.' }
      ] },

      // ----- 2주: 지원 동기 -----
      { day: 6, week: 2, weekTitle: '지원 동기', title: '지원한 이유', sentences: [
        { id: 'en-in-b-06-1', text: 'I applied for this position because I want to grow in marketing.', reading: '', ko: '마케팅 분야에서 성장하고 싶어서 이 직무에 지원했습니다.', keyPhrase: 'applied for this position', altAnswers: ['applied for this job'], tip: 'apply for + 직무, apply to + 회사.' },
        { id: 'en-in-b-06-2', text: "I really like your company's products.", reading: '', ko: '귀사 제품을 정말 좋아합니다.', keyPhrase: "your company's products", altAnswers: [], tip: '좋아하는 제품을 구체적으로 하나 덧붙이면 더 좋습니다.' },
        { id: 'en-in-b-06-3', text: 'This job is a good match for my skills.', reading: '', ko: '이 일은 제 역량과 잘 맞습니다.', keyPhrase: 'a good match for', altAnswers: [], tip: '나와 직무가 맞는 이유를 이어서 말하세요.' },
        { id: 'en-in-b-06-4', text: 'I want to work for a company with a global vision.', reading: '', ko: '글로벌한 비전을 가진 회사에서 일하고 싶습니다.', keyPhrase: 'work for a company', altAnswers: [], tip: '회사의 방향과 내 목표가 같다는 점을 보여 줍니다.' },
        { id: 'en-in-b-06-5', text: 'I heard great things about your team from a friend.', reading: '', ko: '친구에게서 이 팀에 대한 좋은 이야기를 많이 들었습니다.', keyPhrase: 'heard great things about', altAnswers: [], tip: '주변 평판을 들어 관심을 표현하는 방법입니다.' }
      ] },
      { day: 7, week: 2, weekTitle: '지원 동기', title: '회사에 대해 아는 것', sentences: [
        { id: 'en-in-b-07-1', text: 'I know that your company is a leader in online education.', reading: '', ko: '귀사가 온라인 교육 분야의 선두 기업이라는 것을 알고 있습니다.', keyPhrase: 'a leader in', altAnswers: [], tip: '회사를 미리 조사했다는 것을 보여 주는 문장입니다.' },
        { id: 'en-in-b-07-2', text: 'I read about your new product on your website.', reading: '', ko: '웹사이트에서 신제품에 대해 읽었습니다.', keyPhrase: 'read about', altAnswers: [], tip: '최근 소식을 언급하면 관심이 진짜라는 인상을 줍니다.' },
        { id: 'en-in-b-07-3', text: 'Your company has grown quickly over the last five years.', reading: '', ko: '귀사는 지난 5년간 빠르게 성장했습니다.', keyPhrase: 'grown quickly', altAnswers: [], tip: 'over the last ~ years = 지난 ~년 동안.' },
        { id: 'en-in-b-07-4', text: 'I like that you care about the environment.', reading: '', ko: '환경을 생각하는 회사라는 점이 좋습니다.', keyPhrase: 'care about', altAnswers: [], tip: '회사의 가치에 공감하는 표현입니다.' },
        { id: 'en-in-b-07-5', text: 'Your customers are mainly young professionals.', reading: '', ko: '귀사의 고객은 주로 젊은 직장인입니다.', keyPhrase: 'Your customers are mainly', altAnswers: [], tip: '고객층을 알고 있으면 직무 이해도가 높아 보입니다.' }
      ] },
      { day: 8, week: 2, weekTitle: '지원 동기', title: '이 직무에 관심 있는 이유', sentences: [
        { id: 'en-in-b-08-1', text: 'I enjoy working with numbers, so this role suits me.', reading: '', ko: '숫자 다루는 일을 좋아해서 이 직무가 저에게 맞습니다.', keyPhrase: 'this role suits me', altAnswers: [], tip: 'suit = ~에게 맞다.' },
        { id: 'en-in-b-08-2', text: 'I want to use my language skills at work.', reading: '', ko: '업무에서 제 외국어 능력을 활용하고 싶습니다.', keyPhrase: 'use my language skills', altAnswers: [], tip: '내 강점을 직무와 연결하는 표현입니다.' },
        { id: 'en-in-b-08-3', text: 'Helping customers solve problems makes me happy.', reading: '', ko: '고객의 문제 해결을 돕는 일이 저를 행복하게 합니다.', keyPhrase: 'solve problems', altAnswers: [], tip: '일에서 보람을 느끼는 부분을 말합니다.' },
        { id: 'en-in-b-08-4', text: "I've always been interested in design.", reading: '', ko: '저는 항상 디자인에 관심이 있었습니다.', keyPhrase: 'always been interested in', altAnswers: [], tip: '오래된 관심은 현재완료로 말합니다.' },
        { id: 'en-in-b-08-5', text: 'This role is a great chance to learn new skills.', reading: '', ko: '이 직무는 새로운 기술을 배울 좋은 기회입니다.', keyPhrase: 'a great chance to', altAnswers: ['a great opportunity to'], tip: '배우려는 태도는 신입에게 큰 장점입니다.' }
      ] },
      { day: 9, week: 2, weekTitle: '지원 동기', title: '앞으로의 목표', sentences: [
        { id: 'en-in-b-09-1', text: 'My goal is to become an expert in my field.', reading: '', ko: '제 목표는 이 분야의 전문가가 되는 것입니다.', keyPhrase: 'My goal is to', altAnswers: [], tip: '목표를 말할 때 가장 기본 형태입니다.' },
        { id: 'en-in-b-09-2', text: "In the future, I'd like to lead a team.", reading: '', ko: '앞으로는 팀을 이끌고 싶습니다.', keyPhrase: 'In the future', altAnswers: [], tip: "I'd like to로 희망을 부드럽게 말합니다." },
        { id: 'en-in-b-09-3', text: 'I want to keep learning and improving every year.', reading: '', ko: '매년 계속 배우고 발전하고 싶습니다.', keyPhrase: 'keep learning', altAnswers: [], tip: 'keep + 동사ing = 계속 ~하다.' },
        { id: 'en-in-b-09-4', text: 'I hope to work on international projects.', reading: '', ko: '국제 프로젝트에서 일해 보고 싶습니다.', keyPhrase: 'hope to work on', altAnswers: [], tip: 'work on + 프로젝트 = ~을 맡아 일하다.' },
        { id: 'en-in-b-09-5', text: 'I plan to get a professional certificate next year.', reading: '', ko: '내년에 전문 자격증을 딸 계획입니다.', keyPhrase: 'plan to get', altAnswers: [], tip: '구체적인 계획은 목표를 믿음직하게 만듭니다.' }
      ] },
      { day: 10, week: 2, weekTitle: '지원 동기', title: '근무 조건 답변 (입사 가능일 등)', sentences: [
        { id: 'en-in-b-10-1', text: 'I can start working next month.', reading: '', ko: '다음 달부터 일을 시작할 수 있습니다.', keyPhrase: 'start working', altAnswers: [], tip: '입사 가능일은 분명하게 말합니다.' },
        { id: 'en-in-b-10-2', text: "I'm available to start immediately.", reading: '', ko: '바로 시작할 수 있습니다.', keyPhrase: 'available to start', altAnswers: [], tip: 'immediately = 즉시.' },
        { id: 'en-in-b-10-3', text: "I don't mind working on weekends sometimes.", reading: '', ko: '가끔 주말에 일하는 것도 괜찮습니다.', keyPhrase: "don't mind working", altAnswers: ['do not mind working'], tip: "don't mind + 동사ing = ~해도 괜찮다." },
        { id: 'en-in-b-10-4', text: "I'm happy to travel for business if needed.", reading: '', ko: '필요하면 출장도 기꺼이 가겠습니다.', keyPhrase: 'if needed', altAnswers: ['if necessary'], tip: '유연한 태도를 보여 주는 표현입니다.' },
        { id: 'en-in-b-10-5', text: 'It takes me about thirty minutes to get here.', reading: '', ko: '여기까지 오는 데 30분 정도 걸립니다.', keyPhrase: 'It takes me about', altAnswers: [], tip: 'It takes + 사람 + 시간 + to 동사 = ~하는 데 시간이 걸리다.' }
      ] },

      // ----- 3주: 경험 말하기 -----
      { day: 11, week: 3, weekTitle: '경험 말하기', title: '맡았던 업무', sentences: [
        { id: 'en-in-b-11-1', text: 'I was responsible for managing social media accounts.', reading: '', ko: '소셜 미디어 계정 관리를 담당했습니다.', keyPhrase: 'responsible for', altAnswers: [], tip: 'responsible for + 동사ing = ~을 담당하다.' },
        { id: 'en-in-b-11-2', text: 'I handled customer orders and returns.', reading: '', ko: '고객 주문과 반품을 처리했습니다.', keyPhrase: 'handled customer orders', altAnswers: [], tip: 'handle = 처리하다.' },
        { id: 'en-in-b-11-3', text: 'I prepared weekly sales reports for my manager.', reading: '', ko: '상사를 위해 주간 판매 보고서를 작성했습니다.', keyPhrase: 'prepared weekly sales reports', altAnswers: [], tip: '업무는 동사 과거형으로 짧게 나열하면 좋습니다.' },
        { id: 'en-in-b-11-4', text: 'I helped organize events for over one hundred people.', reading: '', ko: '100명 이상이 참석하는 행사 준비를 도왔습니다.', keyPhrase: 'helped organize', altAnswers: ['helped to organize'], tip: '숫자를 넣으면 업무 규모가 잘 전달됩니다.' },
        { id: 'en-in-b-11-5', text: 'I trained two new team members.', reading: '', ko: '신입 팀원 두 명을 교육했습니다.', keyPhrase: 'new team members', altAnswers: [], tip: '누군가를 가르친 경험은 리더십의 씨앗입니다.' }
      ] },
      { day: 12, week: 3, weekTitle: '경험 말하기', title: '팀으로 일한 경험', sentences: [
        { id: 'en-in-b-12-1', text: 'I worked in a team of five people.', reading: '', ko: '다섯 명으로 이루어진 팀에서 일했습니다.', keyPhrase: 'in a team of', altAnswers: ['on a team of'], tip: '팀 규모부터 말하면 상황이 쉽게 그려집니다.' },
        { id: 'en-in-b-12-2', text: 'We worked together to finish the project on time.', reading: '', ko: '함께 협력해서 프로젝트를 제시간에 끝냈습니다.', keyPhrase: 'worked together', altAnswers: [], tip: '팀 경험은 결과까지 함께 말하세요.' },
        { id: 'en-in-b-12-3', text: 'My role in the team was to collect data.', reading: '', ko: '팀에서 제 역할은 데이터를 수집하는 것이었습니다.', keyPhrase: 'My role in the team', altAnswers: ['My role on the team'], tip: '팀 안에서 내가 한 일을 분명히 말합니다.' },
        { id: 'en-in-b-12-4', text: 'I always share information with my team members.', reading: '', ko: '저는 항상 팀원들과 정보를 공유합니다.', keyPhrase: 'share information with', altAnswers: [], tip: '협업 태도를 보여 주는 문장입니다.' },
        { id: 'en-in-b-12-5', text: 'When a teammate needed help, I stepped in.', reading: '', ko: '팀원이 도움이 필요할 때 제가 나서서 도왔습니다.', keyPhrase: 'stepped in', altAnswers: [], tip: 'step in = 나서서 돕다, 끼어들다.' }
      ] },
      { day: 13, week: 3, weekTitle: '경험 말하기', title: '배운 점', sentences: [
        { id: 'en-in-b-13-1', text: 'I learned how to communicate clearly with customers.', reading: '', ko: '고객과 명확하게 소통하는 법을 배웠습니다.', keyPhrase: 'learned how to', altAnswers: [], tip: '경험 이야기는 "배운 점"으로 마무리하면 좋습니다.' },
        { id: 'en-in-b-13-2', text: 'That experience taught me the value of teamwork.', reading: '', ko: '그 경험으로 팀워크의 가치를 배웠습니다.', keyPhrase: 'taught me the value of', altAnswers: [], tip: '경험을 주어로 써서 배운 점을 말합니다.' },
        { id: 'en-in-b-13-3', text: 'I learned to manage my time better.', reading: '', ko: '시간 관리를 더 잘하게 되었습니다.', keyPhrase: 'manage my time', altAnswers: [], tip: 'learn to + 동사 = ~할 수 있게 되다.' },
        { id: 'en-in-b-13-4', text: 'I realized that small details matter a lot.', reading: '', ko: '작은 부분이 매우 중요하다는 것을 깨달았습니다.', keyPhrase: 'I realized that', altAnswers: [], tip: 'matter = 중요하다(동사).' },
        { id: 'en-in-b-13-5', text: 'It helped me become more confident.', reading: '', ko: '그 덕분에 더 자신감이 생겼습니다.', keyPhrase: 'become more confident', altAnswers: [], tip: 'help + 사람 + 동사원형 = ~가 ~하도록 돕다.' }
      ] },
      { day: 14, week: 3, weekTitle: '경험 말하기', title: '어려웠던 점', sentences: [
        { id: 'en-in-b-14-1', text: 'The most difficult part was the tight deadline.', reading: '', ko: '가장 어려웠던 점은 빠듯한 마감이었습니다.', keyPhrase: 'The most difficult part was', altAnswers: ['The hardest part was'], tip: 'tight deadline = 빠듯한 마감.' },
        { id: 'en-in-b-14-2', text: 'At first, it was hard to speak English with clients.', reading: '', ko: '처음에는 고객과 영어로 말하는 것이 어려웠습니다.', keyPhrase: 'At first', altAnswers: [], tip: 'At first로 시작하면 "지금은 나아졌다"는 흐름이 생깁니다.' },
        { id: 'en-in-b-14-3', text: 'I made a mistake, but I fixed it quickly.', reading: '', ko: '실수를 했지만 빨리 바로잡았습니다.', keyPhrase: 'fixed it quickly', altAnswers: [], tip: '실수보다 해결한 과정을 강조하세요.' },
        { id: 'en-in-b-14-4', text: 'I asked my manager for advice.', reading: '', ko: '상사에게 조언을 구했습니다.', keyPhrase: 'asked my manager for advice', altAnswers: [], tip: 'ask + 사람 + for + 것 = ~에게 ~을 요청하다.' },
        { id: 'en-in-b-14-5', text: 'I practiced every day until I got better.', reading: '', ko: '나아질 때까지 매일 연습했습니다.', keyPhrase: 'until I got better', altAnswers: [], tip: '노력의 과정을 보여 주는 문장입니다.' }
      ] },
      { day: 15, week: 3, weekTitle: '경험 말하기', title: '쓸 수 있는 기술·도구', sentences: [
        { id: 'en-in-b-15-1', text: "I'm good at using Excel and PowerPoint.", reading: '', ko: '엑셀과 파워포인트를 잘 다룹니다.', keyPhrase: 'good at using', altAnswers: [], tip: 'be good at + 동사ing = ~을 잘하다.' },
        { id: 'en-in-b-15-2', text: 'I can speak English and a little Japanese.', reading: '', ko: '영어와 일본어를 조금 할 수 있습니다.', keyPhrase: 'a little Japanese', altAnswers: [], tip: '외국어 수준은 정직하게 말하세요.' },
        { id: 'en-in-b-15-3', text: 'I have basic coding skills in Python.', reading: '', ko: '파이썬으로 기초적인 코딩을 할 수 있습니다.', keyPhrase: 'basic coding skills', altAnswers: [], tip: 'basic / intermediate / advanced로 수준을 표현합니다.' },
        { id: 'en-in-b-15-4', text: "I'm familiar with online marketing tools.", reading: '', ko: '온라인 마케팅 도구에 익숙합니다.', keyPhrase: 'familiar with', altAnswers: [], tip: 'be familiar with = ~에 익숙하다.' },
        { id: 'en-in-b-15-5', text: 'I learn new software quickly.', reading: '', ko: '새로운 소프트웨어를 빨리 배웁니다.', keyPhrase: 'learn new software quickly', altAnswers: [], tip: '모르는 도구를 물었을 때 덧붙이기 좋은 문장입니다.' }
      ] },

      // ----- 4주: 면접 마무리 -----
      { day: 16, week: 4, weekTitle: '면접 마무리', title: '질문을 못 알아들었을 때', sentences: [
        { id: 'en-in-b-16-1', text: 'Sorry, could you repeat the question?', reading: '', ko: '죄송하지만 질문을 다시 말씀해 주시겠어요?', keyPhrase: 'repeat the question', altAnswers: [], tip: '못 알아들은 채 답하는 것보다 다시 묻는 것이 훨씬 낫습니다.' },
        { id: 'en-in-b-16-2', text: 'Could you say that in a different way?', reading: '', ko: '다른 말로 설명해 주실 수 있을까요?', keyPhrase: 'in a different way', altAnswers: ['another way'], tip: '단어가 어려울 때 쓰기 좋습니다.' },
        { id: 'en-in-b-16-3', text: 'Do you mean my last job or my current job?', reading: '', ko: '이전 직장을 말씀하시는 건가요, 현재 직장인가요?', keyPhrase: 'Do you mean', altAnswers: [], tip: '질문의 범위를 확인하는 표현입니다.' },
        { id: 'en-in-b-16-4', text: "I'm sorry, I didn't quite understand.", reading: '', ko: '죄송합니다, 잘 이해하지 못했습니다.', keyPhrase: "didn't quite understand", altAnswers: ['did not quite understand'], tip: 'quite를 넣으면 "완전히는 못 알아들었다"는 부드러운 느낌입니다.' },
        { id: 'en-in-b-16-5', text: "Just to check, you're asking about my strengths, right?", reading: '', ko: '확인차 여쭤보면, 제 강점에 대해 물으신 거죠?', keyPhrase: 'Just to check', altAnswers: [], tip: '이해한 내용을 말하고 확인받는 방식입니다.' }
      ] },
      { day: 17, week: 4, weekTitle: '면접 마무리', title: '생각할 시간 요청하기', sentences: [
        { id: 'en-in-b-17-1', text: "That's a good question. Let me think for a moment.", reading: '', ko: '좋은 질문이네요. 잠시 생각해 보겠습니다.', keyPhrase: 'Let me think for a moment', altAnswers: ['Let me think for a second'], tip: '침묵보다 이렇게 말하고 생각하는 것이 좋습니다.' },
        { id: 'en-in-b-17-2', text: 'Can I take a few seconds to think about that?', reading: '', ko: '잠깐 생각할 시간을 가져도 될까요?', keyPhrase: 'take a few seconds', altAnswers: [], tip: '생각할 시간을 요청하는 것은 실례가 아닙니다.' },
        { id: 'en-in-b-17-3', text: 'Let me see, how can I explain this?', reading: '', ko: '음, 이걸 어떻게 설명하면 좋을까요.', keyPhrase: 'Let me see', altAnswers: [], tip: '"음…" 대신 쓰는 자연스러운 연결 표현입니다.' },
        { id: 'en-in-b-17-4', text: "I haven't thought about that before, but I'll try.", reading: '', ko: '전에 생각해 본 적은 없지만 답해 보겠습니다.', keyPhrase: "haven't thought about that before", altAnswers: ['have not thought about that before'], tip: '예상 못 한 질문에도 피하지 않는 태도를 보여 줍니다.' },
        { id: 'en-in-b-17-5', text: 'Give me a second to organize my thoughts.', reading: '', ko: '생각을 정리할 시간을 잠깐 주세요.', keyPhrase: 'organize my thoughts', altAnswers: [], tip: 'Give me a second = 잠깐만요.' }
      ] },
      { day: 18, week: 4, weekTitle: '면접 마무리', title: '면접관에게 질문하기', sentences: [
        { id: 'en-in-b-18-1', text: 'Could you tell me more about the team I would join?', reading: '', ko: '제가 합류할 팀에 대해 더 말씀해 주시겠어요?', keyPhrase: 'tell me more about', altAnswers: [], tip: '"질문 있으세요?"에 "없습니다"보다 질문 하나를 준비하세요.' },
        { id: 'en-in-b-18-2', text: 'What does a typical day look like in this role?', reading: '', ko: '이 직무의 하루 일과는 보통 어떤가요?', keyPhrase: 'a typical day', altAnswers: [], tip: '직무를 구체적으로 알고 싶다는 관심을 보여 줍니다.' },
        { id: 'en-in-b-18-3', text: 'What kind of training do you offer new employees?', reading: '', ko: '신입 직원에게 어떤 교육을 제공하나요?', keyPhrase: 'What kind of training', altAnswers: [], tip: '배우려는 의지를 보여 주는 질문입니다.' },
        { id: 'en-in-b-18-4', text: 'What are the next steps in the hiring process?', reading: '', ko: '채용 절차의 다음 단계는 무엇인가요?', keyPhrase: 'the next steps', altAnswers: [], tip: '면접 끝에 묻기 좋은 질문입니다.' },
        { id: 'en-in-b-18-5', text: 'When can I expect to hear back from you?', reading: '', ko: '결과는 언제쯤 들을 수 있을까요?', keyPhrase: 'hear back from you', altAnswers: [], tip: 'hear back = 답을 듣다.' }
      ] },
      { day: 19, week: 4, weekTitle: '면접 마무리', title: '마지막 한마디', sentences: [
        { id: 'en-in-b-19-1', text: "I'm really excited about this opportunity.", reading: '', ko: '이번 기회가 정말 기대됩니다.', keyPhrase: 'excited about this opportunity', altAnswers: [], tip: '마지막에 열정을 한 번 더 보여 줍니다.' },
        { id: 'en-in-b-19-2', text: 'I believe I can be a great fit for your team.', reading: '', ko: '제가 이 팀에 잘 맞는 사람이 될 수 있다고 믿습니다.', keyPhrase: 'a great fit for', altAnswers: ['a good fit for'], tip: 'fit = 잘 맞는 사람.' },
        { id: 'en-in-b-19-3', text: 'I will work hard to learn quickly.', reading: '', ko: '빨리 배우도록 열심히 일하겠습니다.', keyPhrase: 'work hard', altAnswers: [], tip: '신입이라면 배우는 속도를 약속하세요.' },
        { id: 'en-in-b-19-4', text: 'Thank you for your time and for this opportunity.', reading: '', ko: '시간 내 주시고 기회를 주셔서 감사합니다.', keyPhrase: 'Thank you for your time', altAnswers: [], tip: '면접을 끝내며 하는 인사입니다.' },
        { id: 'en-in-b-19-5', text: 'I hope to work with you soon.', reading: '', ko: '곧 함께 일하게 되기를 바랍니다.', keyPhrase: 'hope to work with you', altAnswers: [], tip: '악수하며 마지막으로 건네는 말입니다.' }
      ] },
      { day: 20, week: 4, weekTitle: '면접 마무리', title: '감사 인사·면접 후 이메일', sentences: [
        { id: 'en-in-b-20-1', text: 'Thank you for interviewing me today.', reading: '', ko: '오늘 면접을 봐 주셔서 감사합니다.', keyPhrase: 'Thank you for interviewing me', altAnswers: [], tip: '면접관에게 직접 하는 감사 인사입니다.' },
        { id: 'en-in-b-20-2', text: 'I enjoyed learning more about your company.', reading: '', ko: '귀사에 대해 더 알게 되어 즐거웠습니다.', keyPhrase: 'enjoyed learning more about', altAnswers: [], tip: '면접을 긍정적인 경험으로 표현합니다.' },
        { id: 'en-in-b-20-3', text: "I'm writing to thank you for the interview yesterday.", reading: '', ko: '어제 면접에 대해 감사 인사를 드리려고 메일 드립니다.', keyPhrase: 'thank you for the interview', altAnswers: [], tip: '면접 후 24시간 안에 감사 메일을 보내면 좋습니다.' },
        { id: 'en-in-b-20-4', text: 'Please let me know if you need any more information.', reading: '', ko: '추가로 필요한 정보가 있으면 알려 주세요.', keyPhrase: 'any more information', altAnswers: ['any further information'], tip: '감사 메일의 마무리 문장입니다.' },
        { id: 'en-in-b-20-5', text: 'I look forward to hearing from you soon.', reading: '', ko: '곧 연락 주시기를 기다리겠습니다.', keyPhrase: 'hearing from you', altAnswers: [], tip: 'look forward to 뒤에는 동사ing가 옵니다.' }
      ] }
    ],

    // =====================================================
    // 중급 — 경험을 구조적으로 (STAR)
    // =====================================================
    intermediate: [
      // ----- 1주: 나를 설명하기 -----
      { day: 1, week: 1, weekTitle: '나를 설명하기', title: '1분 자기소개', sentences: [
        { id: 'en-in-i-01-1', text: "I'm a marketing specialist with five years of experience in the beauty industry.", reading: '', ko: '저는 뷰티 업계에서 5년 경력을 가진 마케팅 전문가입니다.', keyPhrase: 'with five years of experience in', altAnswers: [], tip: '직무 + 경력 + 업계를 한 문장에 담는 자기소개 첫 줄입니다.' },
        { id: 'en-in-i-01-2', text: 'In my current role, I manage campaigns across several digital channels.', reading: '', ko: '현재 직무에서는 여러 디지털 채널에 걸친 캠페인을 관리합니다.', keyPhrase: 'In my current role', altAnswers: [], tip: '현재 하는 일을 이어서 말합니다.' },
        { id: 'en-in-i-01-3', text: 'Most recently, I led a project that increased online sales by thirty percent.', reading: '', ko: '가장 최근에는 온라인 매출을 30% 늘린 프로젝트를 이끌었습니다.', keyPhrase: 'Most recently', altAnswers: [], tip: '대표 성과 하나를 숫자와 함께 넣으세요.' },
        { id: 'en-in-i-01-4', text: 'What I enjoy most about my work is turning data into clear action plans.', reading: '', ko: '제 일에서 가장 좋아하는 점은 데이터를 명확한 실행 계획으로 바꾸는 것입니다.', keyPhrase: 'What I enjoy most about my work is', altAnswers: [], tip: '일에 대한 열정을 보여 주는 문장입니다.' },
        { id: 'en-in-i-01-5', text: "Now I'm looking for a role where I can take on bigger challenges.", reading: '', ko: '이제는 더 큰 도전을 할 수 있는 자리를 찾고 있습니다.', keyPhrase: 'take on bigger challenges', altAnswers: [], tip: '자기소개 끝은 "왜 이 자리인가"로 연결합니다.' }
      ] },
      { day: 2, week: 1, weekTitle: '나를 설명하기', title: '강점과 근거', sentences: [
        { id: 'en-in-i-02-1', text: 'One of my greatest strengths is my ability to solve problems quickly.', reading: '', ko: '제 가장 큰 강점 중 하나는 문제를 빠르게 해결하는 능력입니다.', keyPhrase: 'One of my greatest strengths is', altAnswers: ['One of my biggest strengths is'], tip: 'One of + 최상급 + 복수명사 형태에 주의하세요.' },
        { id: 'en-in-i-02-2', text: 'For example, I once fixed a billing error that had affected hundreds of customers.', reading: '', ko: '예를 들어, 수백 명의 고객에게 영향을 준 청구 오류를 해결한 적이 있습니다.', keyPhrase: 'For example', altAnswers: ['For instance'], tip: '강점 뒤에는 반드시 예시를 붙이세요.' },
        { id: 'en-in-i-02-3', text: 'My colleagues often come to me when they need help with data analysis.', reading: '', ko: '동료들은 데이터 분석에 도움이 필요할 때 자주 저를 찾습니다.', keyPhrase: 'come to me', altAnswers: [], tip: '다른 사람의 행동으로 강점을 증명하는 방법입니다.' },
        { id: 'en-in-i-02-4', text: "I'm known for staying positive even under pressure.", reading: '', ko: '저는 압박 속에서도 긍정적인 태도를 유지하는 것으로 알려져 있습니다.', keyPhrase: "I'm known for", altAnswers: ['I am known for'], tip: 'be known for = ~으로 알려져 있다.' },
        { id: 'en-in-i-02-5', text: 'I think my strongest skill is building good relationships with clients.', reading: '', ko: '제 가장 뛰어난 역량은 고객과 좋은 관계를 쌓는 것이라고 생각합니다.', keyPhrase: 'my strongest skill is', altAnswers: [], tip: '직무에 꼭 필요한 강점을 고르세요.' }
      ] },
      { day: 3, week: 1, weekTitle: '나를 설명하기', title: '약점과 개선 노력', sentences: [
        { id: 'en-in-i-03-1', text: "One area I'm working on is public speaking.", reading: '', ko: '제가 개선하고 있는 부분 하나는 대중 앞에서 말하기입니다.', keyPhrase: "One area I'm working on", altAnswers: ['One area I am working on'], tip: '약점을 "개선 중인 부분"으로 표현하면 긍정적으로 들립니다.' },
        { id: 'en-in-i-03-2', text: 'I used to take on too many tasks at once.', reading: '', ko: '예전에는 한꺼번에 너무 많은 일을 맡곤 했습니다.', keyPhrase: 'I used to', altAnswers: [], tip: 'used to = 예전에는 ~했다(지금은 아님).' },
        { id: 'en-in-i-03-3', text: 'To improve, I joined a presentation club last year.', reading: '', ko: '개선하기 위해 작년에 발표 동아리에 가입했습니다.', keyPhrase: 'To improve', altAnswers: [], tip: '약점 다음에는 반드시 개선 행동을 말하세요.' },
        { id: 'en-in-i-03-4', text: 'Now I use a priority list to focus on what matters most.', reading: '', ko: '지금은 우선순위 목록을 써서 가장 중요한 일에 집중합니다.', keyPhrase: 'focus on what matters most', altAnswers: [], tip: '지금은 달라졌다는 결과로 마무리합니다.' },
        { id: 'en-in-i-03-5', text: "I've made a lot of progress, but I'm still improving.", reading: '', ko: '많이 나아졌지만 여전히 발전하는 중입니다.', keyPhrase: 'made a lot of progress', altAnswers: [], tip: '완벽하다고 하지 않는 겸손함이 신뢰를 줍니다.' }
      ] },
      { day: 4, week: 1, weekTitle: '나를 설명하기', title: '직무·업계 전환 설명', sentences: [
        { id: 'en-in-i-04-1', text: 'I decided to move from teaching into corporate training.', reading: '', ko: '교직에서 기업 교육 분야로 옮기기로 결심했습니다.', keyPhrase: 'move from teaching into', altAnswers: [], tip: 'move from A into B = A에서 B로 옮기다.' },
        { id: 'en-in-i-04-2', text: 'Many of the skills I developed are transferable to this role.', reading: '', ko: '제가 쌓은 역량 중 많은 부분이 이 직무에 그대로 활용될 수 있습니다.', keyPhrase: 'transferable to', altAnswers: [], tip: 'transferable skills = 다른 직무에도 쓸 수 있는 역량.' },
        { id: 'en-in-i-04-3', text: 'I took several online courses to prepare for this career change.', reading: '', ko: '이번 직무 전환을 준비하려고 여러 온라인 강좌를 들었습니다.', keyPhrase: 'prepare for this career change', altAnswers: [], tip: '전환을 위해 한 노력을 구체적으로 말하세요.' },
        { id: 'en-in-i-04-4', text: 'My background gives me a fresh perspective on the industry.', reading: '', ko: '제 이력은 이 업계를 새로운 시각으로 보게 해 줍니다.', keyPhrase: 'a fresh perspective', altAnswers: [], tip: '다른 경력을 약점이 아니라 강점으로 바꾸는 표현입니다.' },
        { id: 'en-in-i-04-5', text: 'This change is a natural next step in my career.', reading: '', ko: '이번 전환은 제 커리어에서 자연스러운 다음 단계입니다.', keyPhrase: 'a natural next step', altAnswers: [], tip: '갑작스러운 변화가 아니라는 점을 강조합니다.' }
      ] },
      { day: 5, week: 1, weekTitle: '나를 설명하기', title: '5년 뒤 목표', sentences: [
        { id: 'en-in-i-05-1', text: 'In five years, I see myself leading a small team.', reading: '', ko: '5년 뒤에는 작은 팀을 이끌고 있을 것이라고 생각합니다.', keyPhrase: 'I see myself', altAnswers: [], tip: '"Where do you see yourself in five years?"에 대한 답입니다.' },
        { id: 'en-in-i-05-2', text: "I'd like to deepen my expertise in data analytics.", reading: '', ko: '데이터 분석 분야의 전문성을 더 깊게 하고 싶습니다.', keyPhrase: 'deepen my expertise', altAnswers: [], tip: 'expertise = 전문성.' },
        { id: 'en-in-i-05-3', text: 'I hope to grow with the company and take on more responsibility.', reading: '', ko: '회사와 함께 성장하며 더 많은 책임을 맡고 싶습니다.', keyPhrase: 'grow with the company', altAnswers: [], tip: '오래 다닐 사람이라는 인상을 줍니다.' },
        { id: 'en-in-i-05-4', text: 'My long-term goal is to manage international projects.', reading: '', ko: '제 장기 목표는 국제 프로젝트를 관리하는 것입니다.', keyPhrase: 'My long-term goal', altAnswers: ['My long term goal'], tip: 'long-term = 장기적인.' },
        { id: 'en-in-i-05-5', text: 'Whatever my title is, I want to keep making a real impact.', reading: '', ko: '직함이 무엇이든 계속 실질적인 영향을 주고 싶습니다.', keyPhrase: 'making a real impact', altAnswers: [], tip: '직함보다 기여를 중시한다는 인상을 줍니다.' }
      ] },

      // ----- 2주: 경험 질문 (STAR) -----
      { day: 6, week: 2, weekTitle: '경험 질문 (STAR)', title: '상황·과제 설명', sentences: [
        { id: 'en-in-i-06-1', text: 'At my previous company, our team was facing a sharp drop in customer satisfaction.', reading: '', ko: '이전 회사에서 저희 팀은 고객 만족도가 급격히 떨어지는 상황에 직면해 있었습니다.', keyPhrase: 'was facing', altAnswers: [], tip: 'STAR의 S(상황): 언제, 어디서, 무슨 문제가 있었는지.' },
        { id: 'en-in-i-06-2', text: 'My task was to find out why customers were unhappy.', reading: '', ko: '제 과제는 고객이 불만족하는 이유를 찾는 것이었습니다.', keyPhrase: 'My task was to', altAnswers: [], tip: 'STAR의 T(과제): 내가 맡은 목표.' },
        { id: 'en-in-i-06-3', text: 'We had only two weeks before the product launch.', reading: '', ko: '제품 출시까지 2주밖에 없었습니다.', keyPhrase: 'We had only', altAnswers: [], tip: '제약 조건을 말하면 이야기에 긴장감이 생깁니다.' },
        { id: 'en-in-i-06-4', text: 'The challenge was that we had no budget for new tools.', reading: '', ko: '문제는 새 도구를 살 예산이 없었다는 것이었습니다.', keyPhrase: 'The challenge was that', altAnswers: [], tip: '어려움을 분명히 해야 해결이 돋보입니다.' },
        { id: 'en-in-i-06-5', text: 'I was asked to lead the project because of my experience with data.', reading: '', ko: '데이터 경험 덕분에 프로젝트를 이끌어 달라는 요청을 받았습니다.', keyPhrase: 'I was asked to lead', altAnswers: [], tip: '왜 내가 맡았는지 말하면 역량이 드러납니다.' }
      ] },
      { day: 7, week: 2, weekTitle: '경험 질문 (STAR)', title: '내가 한 행동 설명', sentences: [
        { id: 'en-in-i-07-1', text: 'First, I analyzed customer feedback from the past six months.', reading: '', ko: '먼저 지난 6개월간의 고객 피드백을 분석했습니다.', keyPhrase: 'analyzed customer feedback', altAnswers: [], tip: 'STAR의 A(행동): First, Then, Finally로 순서대로 말합니다.' },
        { id: 'en-in-i-07-2', text: 'Then I set up weekly meetings to keep everyone informed.', reading: '', ko: '그다음 모두가 상황을 알 수 있도록 주간 회의를 만들었습니다.', keyPhrase: 'keep everyone informed', altAnswers: [], tip: 'keep + 사람 + informed = ~에게 계속 알려 주다.' },
        { id: 'en-in-i-07-3', text: 'I took the initiative to create a simple tracking system.', reading: '', ko: '제가 먼저 나서서 간단한 추적 시스템을 만들었습니다.', keyPhrase: 'took the initiative', altAnswers: [], tip: 'take the initiative = 주도적으로 나서다.' },
        { id: 'en-in-i-07-4', text: 'I worked closely with the design team to fix the main issues.', reading: '', ko: '주요 문제를 해결하기 위해 디자인팀과 긴밀히 협력했습니다.', keyPhrase: 'worked closely with', altAnswers: [], tip: '협업 과정을 보여 주는 표현입니다.' },
        { id: 'en-in-i-07-5', text: 'Whenever problems came up, I made sure to report them right away.', reading: '', ko: '문제가 생길 때마다 바로 보고하도록 했습니다.', keyPhrase: 'Whenever problems came up', altAnswers: [], tip: 'come up = (문제가) 생기다.' }
      ] },
      { day: 8, week: 2, weekTitle: '경험 질문 (STAR)', title: '결과·숫자로 말하기', sentences: [
        { id: 'en-in-i-08-1', text: 'As a result, customer complaints dropped by forty percent.', reading: '', ko: '그 결과 고객 불만이 40% 줄었습니다.', keyPhrase: 'As a result', altAnswers: [], tip: 'STAR의 R(결과): 가능하면 숫자로 말하세요.' },
        { id: 'en-in-i-08-2', text: 'We launched on time and stayed within budget.', reading: '', ko: '제시간에 출시했고 예산도 넘지 않았습니다.', keyPhrase: 'stayed within budget', altAnswers: [], tip: 'within budget = 예산 안에서.' },
        { id: 'en-in-i-08-3', text: 'The new process saved the team about ten hours a week.', reading: '', ko: '새 프로세스로 팀은 일주일에 약 10시간을 절약했습니다.', keyPhrase: 'saved the team', altAnswers: [], tip: '절약한 시간·비용은 좋은 성과 지표입니다.' },
        { id: 'en-in-i-08-4', text: 'My manager later asked me to share the method with other teams.', reading: '', ko: '나중에 상사가 그 방법을 다른 팀에도 공유해 달라고 했습니다.', keyPhrase: 'share the method with', altAnswers: [], tip: '다른 사람의 인정은 결과를 더 설득력 있게 만듭니다.' },
        { id: 'en-in-i-08-5', text: 'That project became a model for future launches.', reading: '', ko: '그 프로젝트는 이후 출시의 본보기가 되었습니다.', keyPhrase: 'became a model for', altAnswers: [], tip: '성과가 이어진 영향을 말하면 좋습니다.' }
      ] },
      { day: 9, week: 2, weekTitle: '경험 질문 (STAR)', title: '팀 갈등 해결 경험', sentences: [
        { id: 'en-in-i-09-1', text: 'Two team members disagreed about which feature to build first.', reading: '', ko: '두 팀원이 어떤 기능을 먼저 만들지를 두고 의견이 달랐습니다.', keyPhrase: 'disagreed about', altAnswers: [], tip: '갈등 상황은 감정이 아니라 사실로 설명합니다.' },
        { id: 'en-in-i-09-2', text: 'I set up a meeting so each person could explain their reasons.', reading: '', ko: '각자 이유를 설명할 수 있도록 회의를 마련했습니다.', keyPhrase: 'explain their reasons', altAnswers: [], tip: '양쪽 이야기를 듣는 과정을 보여 줍니다.' },
        { id: 'en-in-i-09-3', text: 'We listed the pros and cons of each option together.', reading: '', ko: '각 선택지의 장단점을 함께 정리했습니다.', keyPhrase: 'the pros and cons', altAnswers: [], tip: 'pros and cons = 장단점.' },
        { id: 'en-in-i-09-4', text: 'In the end, we agreed on a plan that combined both ideas.', reading: '', ko: '결국 두 아이디어를 합친 계획에 합의했습니다.', keyPhrase: 'In the end', altAnswers: [], tip: 'In the end = 결국, 마침내.' },
        { id: 'en-in-i-09-5', text: 'I learned that most conflicts come from poor communication.', reading: '', ko: '대부분의 갈등이 소통 부족에서 온다는 것을 배웠습니다.', keyPhrase: 'come from poor communication', altAnswers: [], tip: '배운 점으로 마무리하면 답이 완성됩니다.' }
      ] },
      { day: 10, week: 2, weekTitle: '경험 질문 (STAR)', title: '실패 경험', sentences: [
        { id: 'en-in-i-10-1', text: 'Early in my career, I missed an important deadline.', reading: '', ko: '경력 초기에 중요한 마감을 놓친 적이 있습니다.', keyPhrase: 'Early in my career', altAnswers: [], tip: '실패 경험은 너무 치명적이지 않은 것을 고르세요.' },
        { id: 'en-in-i-10-2', text: 'I underestimated how long the task would take.', reading: '', ko: '그 일이 얼마나 걸릴지 과소평가했습니다.', keyPhrase: 'underestimated', altAnswers: [], tip: 'underestimate = 과소평가하다.' },
        { id: 'en-in-i-10-3', text: 'I took responsibility and told my manager immediately.', reading: '', ko: '책임을 인정하고 즉시 상사에게 알렸습니다.', keyPhrase: 'took responsibility', altAnswers: [], tip: '변명보다 책임지는 태도를 보여 주세요.' },
        { id: 'en-in-i-10-4', text: 'Since then, I always build extra time into my schedule.', reading: '', ko: '그 후로는 항상 일정에 여유 시간을 넣습니다.', keyPhrase: 'Since then', altAnswers: [], tip: '실패 후 바뀐 행동을 말합니다.' },
        { id: 'en-in-i-10-5', text: 'That failure taught me to ask for help earlier.', reading: '', ko: '그 실패로 더 일찍 도움을 요청하는 법을 배웠습니다.', keyPhrase: 'ask for help earlier', altAnswers: [], tip: '실패를 배움으로 바꿔 마무리합니다.' }
      ] },

      // ----- 3주: 직무 역량 -----
      { day: 11, week: 3, weekTitle: '직무 역량', title: '프로젝트 성과', sentences: [
        { id: 'en-in-i-11-1', text: 'I led the redesign of our company website last year.', reading: '', ko: '작년에 회사 웹사이트 개편을 이끌었습니다.', keyPhrase: 'led the redesign of', altAnswers: [], tip: 'led(이끌었다)는 이력서·면접의 핵심 동사입니다.' },
        { id: 'en-in-i-11-2', text: 'The project doubled the number of online sign-ups.', reading: '', ko: '그 프로젝트로 온라인 가입자 수가 두 배가 되었습니다.', keyPhrase: 'doubled the number of', altAnswers: [], tip: 'double = 두 배로 만들다.' },
        { id: 'en-in-i-11-3', text: "I'm especially proud of how we handled the tight schedule.", reading: '', ko: '빠듯한 일정을 해낸 방식이 특히 자랑스럽습니다.', keyPhrase: 'especially proud of', altAnswers: [], tip: '과정에 대한 자부심을 말하면 진정성이 느껴집니다.' },
        { id: 'en-in-i-11-4', text: 'The client was so satisfied that they renewed the contract.', reading: '', ko: '고객이 매우 만족해서 계약을 갱신했습니다.', keyPhrase: 'renewed the contract', altAnswers: [], tip: 'so ~ that ~ = 너무 ~해서 ~했다.' },
        { id: 'en-in-i-11-5', text: 'This experience prepared me well for a role like this one.', reading: '', ko: '이 경험 덕분에 이런 직무에 잘 준비되었습니다.', keyPhrase: 'prepared me well for', altAnswers: [], tip: '과거 성과를 지원 직무와 연결합니다.' }
      ] },
      { day: 12, week: 3, weekTitle: '직무 역량', title: '리더십 경험', sentences: [
        { id: 'en-in-i-12-1', text: "Although I wasn't a manager, I led a team of four on that project.", reading: '', ko: '관리자는 아니었지만 그 프로젝트에서 네 명의 팀을 이끌었습니다.', keyPhrase: "Although I wasn't a manager", altAnswers: ['Although I was not a manager'], tip: '직함 없이도 리더십을 보여 줄 수 있습니다.' },
        { id: 'en-in-i-12-2', text: 'I made sure everyone knew their role and deadlines.', reading: '', ko: '모두가 자기 역할과 마감을 알도록 챙겼습니다.', keyPhrase: 'knew their role', altAnswers: [], tip: 'make sure = 확실히 하다, 챙기다.' },
        { id: 'en-in-i-12-3', text: 'I encouraged quieter members to share their ideas.', reading: '', ko: '조용한 팀원들도 아이디어를 낼 수 있도록 독려했습니다.', keyPhrase: 'encouraged quieter members', altAnswers: [], tip: '포용적인 리더십을 보여 줍니다.' },
        { id: 'en-in-i-12-4', text: 'When the team was stressed, I tried to keep the mood positive.', reading: '', ko: '팀이 스트레스를 받을 때는 분위기를 긍정적으로 유지하려 했습니다.', keyPhrase: 'keep the mood positive', altAnswers: [], tip: '팀 분위기 관리도 리더십입니다.' },
        { id: 'en-in-i-12-5', text: 'I believe good leaders support their team rather than control it.', reading: '', ko: '좋은 리더는 팀을 통제하기보다 지원한다고 믿습니다.', keyPhrase: 'rather than', altAnswers: [], tip: 'A rather than B = B보다는 A.' }
      ] },
      { day: 13, week: 3, weekTitle: '직무 역량', title: '우선순위·시간 관리', sentences: [
        { id: 'en-in-i-13-1', text: 'I start each day by listing my top three priorities.', reading: '', ko: '매일 가장 중요한 세 가지를 적는 것으로 하루를 시작합니다.', keyPhrase: 'top three priorities', altAnswers: [], tip: '구체적인 습관을 말하면 믿음직합니다.' },
        { id: 'en-in-i-13-2', text: 'I focus on urgent and important tasks first.', reading: '', ko: '급하고 중요한 일부터 처리합니다.', keyPhrase: 'urgent and important', altAnswers: [], tip: '우선순위 기준을 분명히 말합니다.' },
        { id: 'en-in-i-13-3', text: 'If two deadlines clash, I check with my manager which one comes first.', reading: '', ko: '마감이 겹치면 어느 것이 우선인지 상사에게 확인합니다.', keyPhrase: 'which one comes first', altAnswers: [], tip: 'clash = (일정이) 겹치다.' },
        { id: 'en-in-i-13-4', text: 'I block time in my calendar for deep work.', reading: '', ko: '집중 업무를 위해 캘린더에 시간을 따로 잡아 둡니다.', keyPhrase: 'block time', altAnswers: [], tip: 'deep work = 방해 없이 집중하는 업무.' },
        { id: 'en-in-i-13-5', text: 'I try not to let small tasks pile up.', reading: '', ko: '작은 일들이 쌓이지 않도록 노력합니다.', keyPhrase: 'pile up', altAnswers: [], tip: 'pile up = (일이) 쌓이다.' }
      ] },
      { day: 14, week: 3, weekTitle: '직무 역량', title: '압박 상황 대처', sentences: [
        { id: 'en-in-i-14-1', text: 'I work well under pressure because I stay organized.', reading: '', ko: '체계를 유지하기 때문에 압박 속에서도 일을 잘합니다.', keyPhrase: 'work well under pressure', altAnswers: [], tip: '"압박을 잘 견딘다"에 이유를 붙이세요.' },
        { id: 'en-in-i-14-2', text: 'When things get stressful, I break big tasks into smaller steps.', reading: '', ko: '스트레스가 커지면 큰 일을 작은 단계로 나눕니다.', keyPhrase: 'break big tasks into smaller steps', altAnswers: [], tip: 'break A into B = A를 B로 나누다.' },
        { id: 'en-in-i-14-3', text: 'Once, three urgent requests came in on the same afternoon.', reading: '', ko: '한번은 같은 날 오후에 급한 요청 세 건이 들어왔습니다.', keyPhrase: 'came in', altAnswers: [], tip: '구체적인 상황으로 답을 시작합니다.' },
        { id: 'en-in-i-14-4', text: 'I stayed calm, explained the situation, and set clear priorities.', reading: '', ko: '침착하게 상황을 설명하고 우선순위를 분명히 정했습니다.', keyPhrase: 'set clear priorities', altAnswers: [], tip: '행동 세 가지를 나열하면 정리된 느낌을 줍니다.' },
        { id: 'en-in-i-14-5', text: "Pressure actually helps me focus on what's essential.", reading: '', ko: '압박이 오히려 본질적인 것에 집중하게 도와줍니다.', keyPhrase: "what's essential", altAnswers: ['what is essential'], tip: 'actually로 반전을 주면 인상적입니다.' }
      ] },
      { day: 15, week: 3, weekTitle: '직무 역량', title: '협업·소통 방식', sentences: [
        { id: 'en-in-i-15-1', text: 'I prefer to communicate openly and give regular updates.', reading: '', ko: '열린 소통과 정기적인 업데이트를 선호합니다.', keyPhrase: 'give regular updates', altAnswers: [], tip: '내 소통 스타일을 한 문장으로 정리합니다.' },
        { id: 'en-in-i-15-2', text: "I'm comfortable working with people from different backgrounds.", reading: '', ko: '다양한 배경을 가진 사람들과 일하는 데 익숙합니다.', keyPhrase: 'comfortable working with', altAnswers: [], tip: '글로벌 회사 면접에서 특히 좋은 문장입니다.' },
        { id: 'en-in-i-15-3', text: "I always try to understand the other person's point of view.", reading: '', ko: '항상 상대방의 관점을 이해하려고 노력합니다.', keyPhrase: "the other person's point of view", altAnswers: [], tip: 'point of view = 관점.' },
        { id: 'en-in-i-15-4', text: 'When I disagree, I share my opinion respectfully and with reasons.', reading: '', ko: '의견이 다를 때는 이유와 함께 정중하게 의견을 말합니다.', keyPhrase: 'share my opinion respectfully', altAnswers: [], tip: '반대 의견을 다루는 방식은 자주 나오는 질문입니다.' },
        { id: 'en-in-i-15-5', text: 'I believe the best results come from good teamwork.', reading: '', ko: '최고의 결과는 좋은 팀워크에서 나온다고 믿습니다.', keyPhrase: 'the best results come from', altAnswers: [], tip: '신념으로 답을 마무리합니다.' }
      ] },

      // ----- 4주: 조건과 마무리 -----
      { day: 16, week: 4, weekTitle: '조건과 마무리', title: '이직 사유', sentences: [
        { id: 'en-in-i-16-1', text: "I'm looking for new challenges that will help me grow.", reading: '', ko: '저를 성장시켜 줄 새로운 도전을 찾고 있습니다.', keyPhrase: 'looking for new challenges', altAnswers: [], tip: '이직 사유는 항상 긍정적인 방향으로 말하세요.' },
        { id: 'en-in-i-16-2', text: "I've learned a lot in my current job, but there's limited room for growth.", reading: '', ko: '지금 직장에서 많이 배웠지만 성장할 여지가 제한적입니다.', keyPhrase: 'limited room for growth', altAnswers: [], tip: '현 직장을 비난하지 않고 한계를 설명합니다.' },
        { id: 'en-in-i-16-3', text: 'I want to work for a company with a stronger international focus.', reading: '', ko: '국제 업무 비중이 더 큰 회사에서 일하고 싶습니다.', keyPhrase: 'a stronger international focus', altAnswers: [], tip: '지원 회사의 특징과 연결하면 좋습니다.' },
        { id: 'en-in-i-16-4', text: "My current company is restructuring, so it's a good time for a change.", reading: '', ko: '현재 회사가 구조 조정 중이라 변화하기 좋은 시기입니다.', keyPhrase: 'a good time for a change', altAnswers: [], tip: 'restructuring = 구조 조정.' },
        { id: 'en-in-i-16-5', text: "I'm not leaving because I'm unhappy; I'm moving toward something new.", reading: '', ko: '불만 때문이 아니라 새로운 것을 향해 나아가는 것입니다.', keyPhrase: 'moving toward something new', altAnswers: ['moving towards something new'], tip: '"도망"이 아니라 "향해 간다"로 표현합니다.' }
      ] },
      { day: 17, week: 4, weekTitle: '조건과 마무리', title: '희망 연봉', sentences: [
        { id: 'en-in-i-17-1', text: "Based on my experience, I'm looking for a salary in the range of fifty to fifty-five thousand dollars.", reading: '', ko: '제 경력을 고려해 5만~5만 5천 달러 범위의 연봉을 희망합니다.', keyPhrase: 'in the range of', altAnswers: [], tip: '하나의 숫자보다 범위로 말하면 협상 여지가 생깁니다.' },
        { id: 'en-in-i-17-2', text: "I'm flexible, depending on the overall benefits package.", reading: '', ko: '전체 복리후생에 따라 유연하게 조정할 수 있습니다.', keyPhrase: 'overall benefits package', altAnswers: [], tip: 'benefits package = 복리후생 전체.' },
        { id: 'en-in-i-17-3', text: 'Could you tell me the salary range for this position?', reading: '', ko: '이 직무의 연봉 범위를 알려 주실 수 있을까요?', keyPhrase: 'the salary range for', altAnswers: [], tip: '먼저 회사의 범위를 묻는 것도 좋은 전략입니다.' },
        { id: 'en-in-i-17-4', text: "I'm sure we can agree on a fair number.", reading: '', ko: '적정한 금액에 합의할 수 있을 거라 생각합니다.', keyPhrase: 'agree on a fair number', altAnswers: [], tip: '숫자를 바로 말하기 어려울 때 쓰는 표현입니다.' },
        { id: 'en-in-i-17-5', text: 'Salary is important, but growth opportunities matter more to me.', reading: '', ko: '연봉도 중요하지만 저에게는 성장 기회가 더 중요합니다.', keyPhrase: 'matter more to me', altAnswers: [], tip: '돈만 보는 사람이 아니라는 인상을 줍니다.' }
      ] },
      { day: 18, week: 4, weekTitle: '조건과 마무리', title: '입사 가능 시점·근무 형태', sentences: [
        { id: 'en-in-i-18-1', text: "I'd need to give my current employer one month's notice.", reading: '', ko: '현 직장에 한 달 전에 퇴사 통보를 해야 합니다.', keyPhrase: "one month's notice", altAnswers: ['one month notice'], tip: 'give notice = 퇴사를 미리 알리다.' },
        { id: 'en-in-i-18-2', text: 'I could start as early as the first of next month.', reading: '', ko: '빠르면 다음 달 1일부터 시작할 수 있습니다.', keyPhrase: 'as early as', altAnswers: [], tip: 'as early as = 빠르면 ~부터.' },
        { id: 'en-in-i-18-3', text: "I'm open to a hybrid work schedule.", reading: '', ko: '하이브리드 근무도 괜찮습니다.', keyPhrase: 'open to a hybrid', altAnswers: [], tip: 'hybrid = 재택과 출근을 섞은 근무.' },
        { id: 'en-in-i-18-4', text: "Relocating wouldn't be a problem for me.", reading: '', ko: '근무지 이전은 저에게 문제가 되지 않습니다.', keyPhrase: "wouldn't be a problem", altAnswers: ['would not be a problem'], tip: 'relocate = 근무지를 옮기다, 이사하다.' },
        { id: 'en-in-i-18-5', text: 'Could you tell me how many days a week the team works in the office?', reading: '', ko: '팀이 일주일에 며칠 사무실에서 근무하는지 알려 주실 수 있나요?', keyPhrase: 'how many days a week', altAnswers: [], tip: '근무 형태는 입사 전에 꼭 확인하세요.' }
      ] },
      { day: 19, week: 4, weekTitle: '조건과 마무리', title: '역질문', sentences: [
        { id: 'en-in-i-19-1', text: 'What would success look like in this role after six months?', reading: '', ko: '6개월 뒤 이 직무에서 성공이란 어떤 모습일까요?', keyPhrase: 'What would success look like', altAnswers: [], tip: '면접관이 좋아하는 대표 역질문입니다.' },
        { id: 'en-in-i-19-2', text: 'What are the biggest challenges the team is facing right now?', reading: '', ko: '지금 팀이 겪고 있는 가장 큰 어려움은 무엇인가요?', keyPhrase: 'the biggest challenges', altAnswers: [], tip: '답을 들으면 내가 어떻게 도울지 연결해 말할 수 있습니다.' },
        { id: 'en-in-i-19-3', text: 'How would you describe the team culture?', reading: '', ko: '팀 문화를 어떻게 설명하시겠어요?', keyPhrase: 'How would you describe', altAnswers: [], tip: '나와 맞는 곳인지 확인하는 질문입니다.' },
        { id: 'en-in-i-19-4', text: 'What do you enjoy most about working here?', reading: '', ko: '이곳에서 일하면서 가장 좋은 점은 무엇인가요?', keyPhrase: 'What do you enjoy most about', altAnswers: [], tip: '면접관 개인의 경험을 묻는 질문은 분위기를 부드럽게 합니다.' },
        { id: 'en-in-i-19-5', text: 'Is there anything in my background that makes you hesitate?', reading: '', ko: '제 이력 중에 망설여지는 부분이 있을까요?', keyPhrase: 'makes you hesitate', altAnswers: [], tip: '면접관의 우려를 그 자리에서 풀 기회를 만듭니다.' }
      ] },
      { day: 20, week: 4, weekTitle: '조건과 마무리', title: '마무리 어필', sentences: [
        { id: 'en-in-i-20-1', text: "I'm confident that my experience matches what you're looking for.", reading: '', ko: '제 경험이 찾고 계신 인재상과 맞는다고 확신합니다.', keyPhrase: "matches what you're looking for", altAnswers: ['matches what you are looking for'], tip: '마지막에 자신감을 분명히 보여 줍니다.' },
        { id: 'en-in-i-20-2', text: 'I can bring both strong analytical skills and a positive attitude.', reading: '', ko: '뛰어난 분석력과 긍정적인 태도를 모두 가져올 수 있습니다.', keyPhrase: 'bring both', altAnswers: [], tip: 'bring = (회사에) 가져오다, 기여하다.' },
        { id: 'en-in-i-20-3', text: "After today's conversation, I'm even more excited about this role.", reading: '', ko: '오늘 대화를 나누고 나니 이 직무가 더욱 기대됩니다.', keyPhrase: 'even more excited about', altAnswers: [], tip: '면접에서 들은 내용을 근거로 열정을 표현합니다.' },
        { id: 'en-in-i-20-4', text: "I'm ready to hit the ground running.", reading: '', ko: '바로 성과를 낼 준비가 되어 있습니다.', keyPhrase: 'hit the ground running', altAnswers: [], tip: 'hit the ground running = 시작하자마자 바로 잘 해내다.' },
        { id: 'en-in-i-20-5', text: 'Thank you again for the opportunity to interview for this position.', reading: '', ko: '이 직무 면접 기회를 주셔서 다시 한번 감사드립니다.', keyPhrase: 'the opportunity to interview', altAnswers: [], tip: '감사로 면접을 마무리합니다.' }
      ] }
    ],

    // =====================================================
    // 고급 — 리더급·고난도 질문
    // =====================================================
    advanced: [
      // ----- 1주: 깊이 있는 자기 PR -----
      { day: 1, week: 1, weekTitle: '깊이 있는 자기 PR', title: '커리어를 이야기로 풀기', sentences: [
        { id: 'en-in-a-01-1', text: "Looking back, every role I've taken has built toward this kind of position.", reading: '', ko: '돌이켜 보면 제가 맡았던 모든 역할이 이런 자리를 향해 쌓아 온 과정이었습니다.', keyPhrase: 'built toward', altAnswers: ['built towards'], tip: '경력을 하나의 이야기로 엮는 첫 문장입니다.' },
        { id: 'en-in-a-01-2', text: 'I started in sales, which taught me to understand customers before anything else.', reading: '', ko: '영업으로 시작했는데, 그 경험이 무엇보다 고객을 먼저 이해하는 법을 가르쳐 주었습니다.', keyPhrase: 'before anything else', altAnswers: [], tip: '각 경력 단계에서 얻은 것을 짚어 줍니다.' },
        { id: 'en-in-a-01-3', text: 'Moving into product management was a turning point in my career.', reading: '', ko: '제품 관리로 옮긴 것이 제 커리어의 전환점이었습니다.', keyPhrase: 'a turning point', altAnswers: [], tip: 'turning point = 전환점.' },
        { id: 'en-in-a-01-4', text: 'The common thread throughout my career has been solving complex problems for users.', reading: '', ko: '제 커리어 전반을 관통하는 공통점은 사용자를 위해 복잡한 문제를 해결해 왔다는 것입니다.', keyPhrase: 'The common thread', altAnswers: [], tip: 'common thread = 여러 경험을 꿰는 공통의 실.' },
        { id: 'en-in-a-01-5', text: 'This role feels like the logical culmination of that journey.', reading: '', ko: '이 직무는 그 여정의 자연스러운 정점처럼 느껴집니다.', keyPhrase: 'the logical culmination', altAnswers: [], tip: 'culmination = 정점, 결실.' }
      ] },
      { day: 2, week: 1, weekTitle: '깊이 있는 자기 PR', title: '다른 지원자와의 차별점', sentences: [
        { id: 'en-in-a-02-1', text: 'What sets me apart is that I combine technical depth with business sense.', reading: '', ko: '저를 차별화하는 점은 기술적 깊이와 비즈니스 감각을 함께 갖췄다는 것입니다.', keyPhrase: 'What sets me apart', altAnswers: [], tip: 'set apart = 돋보이게 하다, 차별화하다.' },
        { id: 'en-in-a-02-2', text: "I've worked on both the agency side and the client side, so I understand both perspectives.", reading: '', ko: '대행사와 고객사 양쪽에서 일해 봐서 두 관점을 모두 이해합니다.', keyPhrase: 'both perspectives', altAnswers: [], tip: '흔치 않은 경험 조합을 강조합니다.' },
        { id: 'en-in-a-02-3', text: "Unlike many candidates, I've already managed a global launch from start to finish.", reading: '', ko: '많은 지원자와 달리 저는 글로벌 출시를 처음부터 끝까지 관리해 본 경험이 있습니다.', keyPhrase: 'from start to finish', altAnswers: [], tip: '다른 지원자와 비교해 나만의 경험을 부각합니다.' },
        { id: 'en-in-a-02-4', text: 'I bring a track record of turning around underperforming teams.', reading: '', ko: '부진한 팀을 회생시킨 실적이 있습니다.', keyPhrase: 'a track record of', altAnswers: [], tip: 'track record = 검증된 실적, turn around = 회생시키다.' },
        { id: 'en-in-a-02-5', text: 'My network in the Asian market could open doors for your expansion.', reading: '', ko: '아시아 시장의 제 인맥이 귀사의 확장에 길을 열어 줄 수 있습니다.', keyPhrase: 'open doors for', altAnswers: [], tip: '회사에 줄 수 있는 구체적 가치를 말합니다.' }
      ] },
      { day: 3, week: 1, weekTitle: '깊이 있는 자기 PR', title: '가치관·일하는 방식', sentences: [
        { id: 'en-in-a-03-1', text: 'I believe in leading by example rather than by title.', reading: '', ko: '직함이 아니라 솔선수범으로 이끄는 것을 믿습니다.', keyPhrase: 'leading by example', altAnswers: [], tip: 'lead by example = 솔선수범하다.' },
        { id: 'en-in-a-03-2', text: 'Transparency is a core value for me, especially when things go wrong.', reading: '', ko: '투명성은 특히 일이 잘못될 때 저에게 핵심 가치입니다.', keyPhrase: 'a core value', altAnswers: [], tip: '가치관에는 "언제 가장 중요한지"를 붙이면 깊어집니다.' },
        { id: 'en-in-a-03-3', text: "I'm at my best in environments that reward ownership and initiative.", reading: '', ko: '주인 의식과 주도성을 인정해 주는 환경에서 저는 최고의 역량을 발휘합니다.', keyPhrase: "I'm at my best", altAnswers: ['I am at my best'], tip: 'ownership = 주인 의식.' },
        { id: 'en-in-a-03-4', text: "I'd rather make a decision with eighty percent of the information than wait for perfect data.", reading: '', ko: '완벽한 데이터를 기다리기보다 80%의 정보로 결정을 내리는 편입니다.', keyPhrase: "I'd rather make a decision", altAnswers: ['I would rather make a decision'], tip: "I'd rather A than B = B보다 A를 택하겠다." },
        { id: 'en-in-a-03-5', text: 'For me, how we achieve results matters as much as the results themselves.', reading: '', ko: '저에게는 결과를 어떻게 이루는지가 결과 자체만큼 중요합니다.', keyPhrase: 'matters as much as', altAnswers: [], tip: '과정과 결과를 모두 중시하는 태도를 보여 줍니다.' }
      ] },
      { day: 4, week: 1, weekTitle: '깊이 있는 자기 PR', title: '경력 공백 설명', sentences: [
        { id: 'en-in-a-04-1', text: 'I took a year off to care for a family member, which was the right decision at the time.', reading: '', ko: '가족을 돌보기 위해 1년을 쉬었고, 당시에는 옳은 결정이었습니다.', keyPhrase: 'took a year off', altAnswers: [], tip: '공백은 숨기지 말고 짧고 담담하게 설명합니다.' },
        { id: 'en-in-a-04-2', text: 'During that period, I kept my skills current through online courses.', reading: '', ko: '그 기간에도 온라인 강좌로 역량을 최신으로 유지했습니다.', keyPhrase: 'kept my skills current', altAnswers: ['kept my skills up to date'], tip: 'current = 최신의.' },
        { id: 'en-in-a-04-3', text: 'The break gave me clarity about what I want from the next stage of my career.', reading: '', ko: '그 휴식 덕분에 커리어의 다음 단계에서 원하는 것이 분명해졌습니다.', keyPhrase: 'gave me clarity about', altAnswers: [], tip: '공백을 성찰의 시간으로 바꿔 말합니다.' },
        { id: 'en-in-a-04-4', text: "I'm fully ready to return to work and fully committed to this role.", reading: '', ko: '업무에 복귀할 준비가 완전히 되어 있고 이 직무에 전념할 것입니다.', keyPhrase: 'fully committed to', altAnswers: [], tip: '면접관의 걱정(다시 그만둘까?)을 직접 풀어 줍니다.' },
        { id: 'en-in-a-04-5', text: 'I also did some freelance consulting, which kept me connected to the industry.', reading: '', ko: '프리랜서 컨설팅도 해서 업계와 계속 연결되어 있었습니다.', keyPhrase: 'kept me connected to', altAnswers: [], tip: '공백 중 활동을 덧붙이면 좋습니다.' }
      ] },
      { day: 5, week: 1, weekTitle: '깊이 있는 자기 PR', title: '경력 과잉·직급 우려에 답하기', sentences: [
        { id: 'en-in-a-05-1', text: 'I understand the concern that I might be overqualified for this position.', reading: '', ko: '제가 이 직무에 비해 경력이 과하다는 우려가 있으실 수 있다는 것 이해합니다.', keyPhrase: 'overqualified', altAnswers: [], tip: '우려를 먼저 인정하면 방어적으로 보이지 않습니다.' },
        { id: 'en-in-a-05-2', text: 'Title matters less to me than the chance to do meaningful work.', reading: '', ko: '저에게는 직함보다 의미 있는 일을 할 기회가 더 중요합니다.', keyPhrase: 'matters less to me than', altAnswers: [], tip: '동기가 직급이 아님을 보여 줍니다.' },
        { id: 'en-in-a-05-3', text: 'My experience means I can get up to speed quickly and mentor others.', reading: '', ko: '제 경험 덕분에 빨리 업무에 적응하고 다른 사람을 지도할 수도 있습니다.', keyPhrase: 'get up to speed', altAnswers: [], tip: 'get up to speed = 업무를 빠르게 파악하다.' },
        { id: 'en-in-a-05-4', text: "I'm not looking for a stepping stone; I want to stay and grow here.", reading: '', ko: '징검다리로 삼으려는 것이 아니라 이곳에 머물며 성장하고 싶습니다.', keyPhrase: 'a stepping stone', altAnswers: [], tip: 'stepping stone = 다음으로 가기 위한 디딤돌.' },
        { id: 'en-in-a-05-5', text: 'I see this as a long-term commitment, not a temporary move.', reading: '', ko: '일시적인 이동이 아니라 장기적인 약속으로 생각합니다.', keyPhrase: 'a long-term commitment', altAnswers: ['a long term commitment'], tip: '오래 일할 의지를 분명히 합니다.' }
      ] },

      // ----- 2주: 리더십·전략 -----
      { day: 6, week: 2, weekTitle: '리더십·전략', title: '팀 만들기·채용', sentences: [
        { id: 'en-in-a-06-1', text: "When building a team, I look for people who complement each other's strengths.", reading: '', ko: '팀을 꾸릴 때는 서로의 강점을 보완하는 사람들을 찾습니다.', keyPhrase: "complement each other's strengths", altAnswers: [], tip: 'complement(보완하다)와 compliment(칭찬하다)를 구분하세요.' },
        { id: 'en-in-a-06-2', text: 'I hire for attitude and potential, then train for skills.', reading: '', ko: '태도와 잠재력을 보고 채용하고, 기술은 교육으로 키웁니다.', keyPhrase: 'hire for attitude', altAnswers: [], tip: '채용 철학을 한 문장으로 표현합니다.' },
        { id: 'en-in-a-06-3', text: 'I grew my last team from three to twelve people in eighteen months.', reading: '', ko: '이전 팀을 18개월 만에 3명에서 12명으로 키웠습니다.', keyPhrase: 'grew my last team', altAnswers: [], tip: '팀 규모의 변화는 리더십을 보여 주는 숫자입니다.' },
        { id: 'en-in-a-06-4', text: 'Diversity of thought has consistently led to better decisions on my teams.', reading: '', ko: '다양한 사고가 저희 팀에서 늘 더 나은 결정으로 이어졌습니다.', keyPhrase: 'Diversity of thought', altAnswers: [], tip: 'consistently = 일관되게, 늘.' },
        { id: 'en-in-a-06-5', text: 'I invest a lot of time in onboarding so new hires feel supported from day one.', reading: '', ko: '신규 입사자가 첫날부터 지원받는다고 느끼도록 온보딩에 많은 시간을 투자합니다.', keyPhrase: 'from day one', altAnswers: [], tip: 'onboarding = 신규 입사자 적응 과정.' }
      ] },
      { day: 7, week: 2, weekTitle: '리더십·전략', title: '성과가 낮은 팀원 관리', sentences: [
        { id: 'en-in-a-07-1', text: "First, I try to understand whether it's a skill issue or a motivation issue.", reading: '', ko: '먼저 그것이 역량의 문제인지 동기의 문제인지 파악하려고 합니다.', keyPhrase: 'a skill issue or a motivation issue', altAnswers: [], tip: '원인을 나눠 진단하는 리더의 사고를 보여 줍니다.' },
        { id: 'en-in-a-07-2', text: 'I set clear expectations and agree on measurable goals together.', reading: '', ko: '명확한 기대치를 정하고 측정 가능한 목표에 함께 합의합니다.', keyPhrase: 'set clear expectations', altAnswers: [], tip: 'measurable = 측정 가능한.' },
        { id: 'en-in-a-07-3', text: 'I schedule regular check-ins to track progress and offer support.', reading: '', ko: '진행 상황을 확인하고 지원하기 위해 정기 면담을 잡습니다.', keyPhrase: 'regular check-ins', altAnswers: ['regular check ins'], tip: 'check-in = 짧은 정기 점검 대화.' },
        { id: 'en-in-a-07-4', text: 'In one case, a struggling team member became one of our top performers within a year.', reading: '', ko: '한 사례에서는 어려움을 겪던 팀원이 1년 만에 최고 성과자 중 한 명이 되었습니다.', keyPhrase: 'top performers', altAnswers: [], tip: '실제 사례로 방법이 통했음을 증명합니다.' },
        { id: 'en-in-a-07-5', text: "If there's no improvement despite support, I make the difficult decision fairly and respectfully.", reading: '', ko: '지원에도 개선이 없으면 공정하고 존중하는 방식으로 어려운 결정을 내립니다.', keyPhrase: 'make the difficult decision', altAnswers: [], tip: '필요할 때 결단할 수 있다는 점도 보여 줘야 합니다.' }
      ] },
      { day: 8, week: 2, weekTitle: '리더십·전략', title: '이해관계자 설득', sentences: [
        { id: 'en-in-a-08-1', text: 'I start by mapping out who the key stakeholders are and what they care about.', reading: '', ko: '먼저 핵심 이해관계자가 누구이고 무엇을 중요하게 여기는지 정리합니다.', keyPhrase: 'key stakeholders', altAnswers: [], tip: 'stakeholder = 이해관계자, map out = 정리해서 그리다.' },
        { id: 'en-in-a-08-2', text: 'I tailor my message to each audience instead of using one pitch for everyone.', reading: '', ko: '모두에게 같은 설명을 하지 않고 대상마다 메시지를 맞춥니다.', keyPhrase: 'tailor my message', altAnswers: [], tip: 'tailor = (대상에 맞게) 맞추다.' },
        { id: 'en-in-a-08-3', text: 'Getting early buy-in from finance saved us months of back-and-forth.', reading: '', ko: '재무팀의 지지를 일찍 얻어 몇 달간의 줄다리기를 줄였습니다.', keyPhrase: 'early buy-in', altAnswers: ['early buy in'], tip: 'buy-in = 동의와 지지, back-and-forth = 오가는 실랑이.' },
        { id: 'en-in-a-08-4', text: 'When the sales director pushed back, I invited him to co-design the solution.', reading: '', ko: '영업 이사가 반대했을 때 해결책을 함께 설계하자고 제안했습니다.', keyPhrase: 'pushed back', altAnswers: [], tip: 'push back = 반대하다, 저항하다.' },
        { id: 'en-in-a-08-5', text: 'People support what they help create.', reading: '', ko: '사람들은 자신이 함께 만든 것을 지지합니다.', keyPhrase: 'help create', altAnswers: [], tip: '설득 철학을 한 문장으로 정리한 표현입니다.' }
      ] },
      { day: 9, week: 2, weekTitle: '리더십·전략', title: '전략적 의사결정', sentences: [
        { id: 'en-in-a-09-1', text: 'I weigh short-term gains against long-term impact before making a call.', reading: '', ko: '결정하기 전에 단기 이익과 장기 영향을 저울질합니다.', keyPhrase: 'weigh short-term gains against', altAnswers: ['weigh short term gains against'], tip: 'weigh A against B = A와 B를 비교해 따지다.' },
        { id: 'en-in-a-09-2', text: 'We decided to exit a profitable market to focus on our core business.', reading: '', ko: '핵심 사업에 집중하기 위해 수익이 나는 시장에서 철수하기로 결정했습니다.', keyPhrase: 'focus on our core business', altAnswers: [], tip: '어려운 선택일수록 전략적 사고가 드러납니다.' },
        { id: 'en-in-a-09-3', text: 'I relied on data, but I also listened to people on the front line.', reading: '', ko: '데이터에 의존했지만 현장 사람들의 이야기도 들었습니다.', keyPhrase: 'people on the front line', altAnswers: [], tip: 'front line = 현장, 최일선.' },
        { id: 'en-in-a-09-4', text: 'In hindsight, it was the right call, although it was unpopular at first.', reading: '', ko: '돌이켜 보면 처음엔 인기가 없었지만 옳은 결정이었습니다.', keyPhrase: 'In hindsight', altAnswers: [], tip: 'in hindsight = 지나고 보니.' },
        { id: 'en-in-a-09-5', text: 'I always ask what would happen if we did nothing.', reading: '', ko: '저는 항상 아무것도 하지 않으면 어떻게 될지를 묻습니다.', keyPhrase: 'if we did nothing', altAnswers: [], tip: '현상 유지의 비용을 따지는 습관을 보여 줍니다.' }
      ] },
      { day: 10, week: 2, weekTitle: '리더십·전략', title: '변화 관리', sentences: [
        { id: 'en-in-a-10-1', text: 'I led a company-wide shift to a new project management system.', reading: '', ko: '새 프로젝트 관리 시스템으로의 전사적 전환을 이끌었습니다.', keyPhrase: 'company-wide shift', altAnswers: ['company wide shift'], tip: 'company-wide = 전사적인.' },
        { id: 'en-in-a-10-2', text: "The biggest obstacle wasn't the technology; it was people's habits.", reading: '', ko: '가장 큰 장애물은 기술이 아니라 사람들의 습관이었습니다.', keyPhrase: 'The biggest obstacle', altAnswers: [], tip: '변화의 핵심이 사람이라는 통찰을 보여 줍니다.' },
        { id: 'en-in-a-10-3', text: 'I identified early adopters in each team to act as champions.', reading: '', ko: '각 팀에서 얼리어답터를 찾아 변화의 선도자 역할을 맡겼습니다.', keyPhrase: 'early adopters', altAnswers: [], tip: 'champion = (변화를) 앞장서 지지하는 사람.' },
        { id: 'en-in-a-10-4', text: 'We communicated the why before the how.', reading: '', ko: '"어떻게"보다 "왜"를 먼저 전달했습니다.', keyPhrase: 'the why before the how', altAnswers: [], tip: '짧지만 인상적인 변화 관리 원칙입니다.' },
        { id: 'en-in-a-10-5', text: 'Within six months, adoption reached ninety percent.', reading: '', ko: '6개월 만에 도입률이 90%에 이르렀습니다.', keyPhrase: 'adoption reached', altAnswers: [], tip: 'adoption = (새 시스템의) 도입·사용률.' }
      ] },

      // ----- 3주: 고난도 질문 -----
      { day: 11, week: 3, weekTitle: '고난도 질문', title: '케이스 질문 접근법', sentences: [
        { id: 'en-in-a-11-1', text: "Before jumping to a solution, I'd like to clarify a few assumptions.", reading: '', ko: '해결책으로 바로 가기 전에 몇 가지 전제를 확인하고 싶습니다.', keyPhrase: 'clarify a few assumptions', altAnswers: [], tip: '케이스 질문은 전제 확인부터 시작하세요.' },
        { id: 'en-in-a-11-2', text: "I'd break this problem down into three parts: market, cost, and timing.", reading: '', ko: '이 문제를 시장, 비용, 시기의 세 부분으로 나눠 보겠습니다.', keyPhrase: 'break this problem down', altAnswers: [], tip: '구조를 먼저 말하면 생각이 정리돼 보입니다.' },
        { id: 'en-in-a-11-3', text: 'Let me walk you through my thinking step by step.', reading: '', ko: '제 생각을 단계별로 설명드리겠습니다.', keyPhrase: 'walk you through my thinking', altAnswers: [], tip: '결론보다 사고 과정을 보는 질문에 좋습니다.' },
        { id: 'en-in-a-11-4', text: "If I had to make a rough estimate, I'd say around two million users.", reading: '', ko: '대략 추정해야 한다면 약 200만 명의 사용자라고 하겠습니다.', keyPhrase: 'a rough estimate', altAnswers: [], tip: '추정 질문에서는 근거와 함께 숫자를 말합니다.' },
        { id: 'en-in-a-11-5', text: 'Based on this analysis, my recommendation would be to enter the market next year.', reading: '', ko: '이 분석을 바탕으로 내년에 시장에 진입할 것을 권하겠습니다.', keyPhrase: 'Based on this analysis', altAnswers: [], tip: '분석 후에는 반드시 분명한 결론을 내리세요.' }
      ] },
      { day: 12, week: 3, weekTitle: '고난도 질문', title: '가정형 질문에 답하기', sentences: [
        { id: 'en-in-a-12-1', text: 'If I joined and found the project was behind schedule, my first step would be to understand why.', reading: '', ko: '입사해서 프로젝트가 지연된 것을 알게 된다면 첫 단계는 그 이유를 파악하는 것입니다.', keyPhrase: 'my first step would be to', altAnswers: [], tip: '가정형 질문은 would로 답합니다.' },
        { id: 'en-in-a-12-2', text: "Hypothetically, if two priorities conflicted, I'd align with my manager on the business impact.", reading: '', ko: '가정해서 두 우선순위가 충돌한다면 비즈니스 영향을 기준으로 상사와 방향을 맞추겠습니다.', keyPhrase: 'align with my manager', altAnswers: [], tip: 'align with = ~와 방향을 맞추다.' },
        { id: 'en-in-a-12-3', text: 'In that situation, I would gather the facts before reacting.', reading: '', ko: '그런 상황이라면 반응하기 전에 먼저 사실을 모으겠습니다.', keyPhrase: 'gather the facts', altAnswers: [], tip: '침착한 판단력을 보여 주는 답입니다.' },
        { id: 'en-in-a-12-4', text: "I'd probably handle it the same way I did in a similar case at my last job.", reading: '', ko: '아마 이전 직장의 비슷한 사례에서 했던 방식대로 처리할 것 같습니다.', keyPhrase: 'in a similar case', altAnswers: [], tip: '가정형 질문에 실제 경험을 연결하면 신뢰도가 올라갑니다.' },
        { id: 'en-in-a-12-5', text: 'It would depend on the context, but my general approach would be to act quickly and communicate clearly.', reading: '', ko: '상황에 따라 다르겠지만 일반적으로는 빠르게 행동하고 명확히 소통하겠습니다.', keyPhrase: 'It would depend on the context', altAnswers: [], tip: '"상황에 따라"로 끝내지 말고 원칙을 꼭 덧붙이세요.' }
      ] },
      { day: 13, week: 3, weekTitle: '고난도 질문', title: '실패에서 얻은 교훈 (심화)', sentences: [
        { id: 'en-in-a-13-1', text: 'The biggest mistake of my career was launching a product without enough user testing.', reading: '', ko: '제 커리어에서 가장 큰 실수는 충분한 사용자 테스트 없이 제품을 출시한 것이었습니다.', keyPhrase: 'The biggest mistake of my career', altAnswers: [], tip: '고급 면접에서는 실제로 의미 있는 실패를 고르세요.' },
        { id: 'en-in-a-13-2', text: 'I was so focused on speed that I ignored early warning signs.', reading: '', ko: '속도에만 집중한 나머지 초기 경고 신호를 무시했습니다.', keyPhrase: 'early warning signs', altAnswers: [], tip: '원인을 스스로 분석하는 태도를 보여 줍니다.' },
        { id: 'en-in-a-13-3', text: 'I owned the failure publicly and led the recovery plan.', reading: '', ko: '공개적으로 실패를 인정하고 회복 계획을 이끌었습니다.', keyPhrase: 'owned the failure', altAnswers: [], tip: 'own = 책임을 온전히 지다.' },
        { id: 'en-in-a-13-4', text: 'It fundamentally changed how I balance speed and quality.', reading: '', ko: '그 일은 속도와 품질의 균형을 잡는 방식을 근본적으로 바꿔 놓았습니다.', keyPhrase: 'fundamentally changed', altAnswers: [], tip: '교훈이 일하는 방식을 바꿨다는 점을 말합니다.' },
        { id: 'en-in-a-13-5', text: 'Today, I build in checkpoints that would have caught that problem.', reading: '', ko: '지금은 그런 문제를 잡아낼 수 있는 점검 단계를 미리 넣어 둡니다.', keyPhrase: 'build in checkpoints', altAnswers: [], tip: 'would have caught = (그때 있었다면) 잡아냈을.' }
      ] },
      { day: 14, week: 3, weekTitle: '고난도 질문', title: '윤리적 딜레마', sentences: [
        { id: 'en-in-a-14-1', text: 'I was once asked to present numbers in a way that I felt was misleading.', reading: '', ko: '한번은 오해를 불러일으킨다고 느낀 방식으로 수치를 발표하라는 요청을 받았습니다.', keyPhrase: 'felt was misleading', altAnswers: [], tip: 'misleading = 오해를 불러일으키는.' },
        { id: 'en-in-a-14-2', text: 'I raised my concerns privately with my manager first.', reading: '', ko: '먼저 상사에게 개인적으로 우려를 전했습니다.', keyPhrase: 'raised my concerns privately', altAnswers: [], tip: '공개적 대립보다 먼저 조용히 문제를 제기합니다.' },
        { id: 'en-in-a-14-3', text: 'I suggested an alternative that was accurate but still told a positive story.', reading: '', ko: '정확하면서도 긍정적인 메시지를 전할 수 있는 대안을 제안했습니다.', keyPhrase: 'suggested an alternative', altAnswers: [], tip: '거부만 하지 않고 해결책을 내놓는 태도입니다.' },
        { id: 'en-in-a-14-4', text: "Integrity isn't negotiable for me, even under pressure to hit targets.", reading: '', ko: '목표 달성 압박이 있어도 정직함은 저에게 타협할 수 없는 부분입니다.', keyPhrase: "isn't negotiable", altAnswers: ['is not negotiable'], tip: 'integrity = 정직함, 도덕성.' },
        { id: 'en-in-a-14-5', text: 'In the long run, trust is worth more than any short-term result.', reading: '', ko: '장기적으로 신뢰는 어떤 단기 성과보다 가치가 있습니다.', keyPhrase: 'In the long run', altAnswers: [], tip: '가치관으로 답을 마무리합니다.' }
      ] },
      { day: 15, week: 3, weekTitle: '고난도 질문', title: '모르는 질문에 대처', sentences: [
        { id: 'en-in-a-15-1', text: "I haven't worked with that specific tool, but I've used similar platforms.", reading: '', ko: '그 특정 도구는 써 보지 않았지만 비슷한 플랫폼은 써 봤습니다.', keyPhrase: 'that specific tool', altAnswers: [], tip: '모른다고 끝내지 말고 비슷한 경험으로 연결합니다.' },
        { id: 'en-in-a-15-2', text: "I don't want to give you an inaccurate answer, so let me be honest.", reading: '', ko: '부정확한 답을 드리고 싶지 않아 솔직하게 말씀드리겠습니다.', keyPhrase: 'let me be honest', altAnswers: [], tip: '정직함은 고급 면접에서 큰 장점입니다.' },
        { id: 'en-in-a-15-3', text: "I'm not familiar with that regulation, but here's how I would find out.", reading: '', ko: '그 규정은 잘 모르지만, 제가 어떻게 알아볼지 말씀드리겠습니다.', keyPhrase: "here's how I would find out", altAnswers: ['here is how I would find out'], tip: '답 대신 "찾는 방법"을 보여 주는 기술입니다.' },
        { id: 'en-in-a-15-4', text: "That's not an area I've worked in directly, but I'm a fast learner.", reading: '', ko: '직접 일해 본 분야는 아니지만 저는 빨리 배웁니다.', keyPhrase: 'a fast learner', altAnswers: ['a quick learner'], tip: '말로만 하지 말고 빨리 배운 사례를 덧붙이면 더 좋습니다.' },
        { id: 'en-in-a-15-5', text: "I'd be happy to follow up with a more detailed answer after the interview.", reading: '', ko: '면접 후에 더 자세한 답변을 보내 드리겠습니다.', keyPhrase: 'follow up with a more detailed answer', altAnswers: [], tip: '실제로 감사 메일에 답을 보내면 큰 인상을 남깁니다.' }
      ] },

      // ----- 4주: 협상과 마무리 -----
      { day: 16, week: 4, weekTitle: '협상과 마무리', title: '처우 협상', sentences: [
        { id: 'en-in-a-16-1', text: "I'm very excited about the offer, and I'd like to discuss the compensation a bit further.", reading: '', ko: '제안에 매우 기쁘며, 보상에 대해 조금 더 논의하고 싶습니다.', keyPhrase: 'discuss the compensation', altAnswers: [], tip: '감사와 열정을 먼저 표현한 뒤 협상을 시작합니다.' },
        { id: 'en-in-a-16-2', text: 'Based on my research and experience, I was expecting something closer to ninety thousand.', reading: '', ko: '제 조사와 경력을 바탕으로 9만 달러에 더 가까운 금액을 기대했습니다.', keyPhrase: 'closer to', altAnswers: [], tip: '근거(조사·경력)를 함께 말하면 요구가 합리적으로 들립니다.' },
        { id: 'en-in-a-16-3', text: 'Is there any flexibility on the base salary?', reading: '', ko: '기본급에 조정의 여지가 있을까요?', keyPhrase: 'flexibility on the base salary', altAnswers: [], tip: 'base salary = 기본급.' },
        { id: 'en-in-a-16-4', text: 'If the salary is fixed, could we look at a signing bonus or extra vacation days?', reading: '', ko: '연봉이 고정이라면 입사 보너스나 추가 휴가를 검토해 주실 수 있을까요?', keyPhrase: 'a signing bonus', altAnswers: ['a sign-on bonus'], tip: '연봉 외의 조건으로 협상 범위를 넓힙니다.' },
        { id: 'en-in-a-16-5', text: "I'm confident we can reach a package that works for both sides.", reading: '', ko: '양쪽 모두에게 맞는 처우 조건에 이를 수 있다고 확신합니다.', keyPhrase: 'a package that works for both sides', altAnswers: [], tip: '협상을 긍정적으로 마무리합니다.' }
      ] },
      { day: 17, week: 4, weekTitle: '협상과 마무리', title: '다른 회사 제안 언급', sentences: [
        { id: 'en-in-a-17-1', text: "I want to be transparent that I'm also in the final stages with another company.", reading: '', ko: '다른 회사와도 최종 단계에 있다는 점을 투명하게 말씀드리고 싶습니다.', keyPhrase: 'in the final stages', altAnswers: [], tip: '압박이 아니라 정보 공유처럼 말하는 것이 핵심입니다.' },
        { id: 'en-in-a-17-2', text: 'Your company is my first choice, which is why I wanted to talk to you first.', reading: '', ko: '귀사가 제 1순위라서 먼저 말씀드리고 싶었습니다.', keyPhrase: 'my first choice', altAnswers: ['my top choice'], tip: '1순위라는 점을 분명히 해 관계를 지킵니다.' },
        { id: 'en-in-a-17-3', text: "I've received another offer, and I need to respond by Friday.", reading: '', ko: '다른 곳에서 제안을 받았고 금요일까지 답을 해야 합니다.', keyPhrase: 'received another offer', altAnswers: [], tip: '기한을 사실대로 알려 줍니다.' },
        { id: 'en-in-a-17-4', text: 'Is there any way to speed up your decision process?', reading: '', ko: '결정 절차를 앞당길 방법이 있을까요?', keyPhrase: 'speed up your decision process', altAnswers: [], tip: '정중하게 일정 조율을 요청합니다.' },
        { id: 'en-in-a-17-5', text: "I'd much rather join your team if we can make the numbers work.", reading: '', ko: '조건만 맞출 수 있다면 귀사 팀에 합류하고 싶은 마음이 훨씬 큽니다.', keyPhrase: 'make the numbers work', altAnswers: [], tip: 'make the numbers work = 조건(숫자)을 맞추다.' }
      ] },
      { day: 18, week: 4, weekTitle: '협상과 마무리', title: '조직 문화 질문', sentences: [
        { id: 'en-in-a-18-1', text: 'How does the company support people when they make mistakes?', reading: '', ko: '직원이 실수했을 때 회사는 어떻게 지원하나요?', keyPhrase: 'when they make mistakes', altAnswers: [], tip: '심리적 안전감을 확인하는 좋은 질문입니다.' },
        { id: 'en-in-a-18-2', text: 'How are decisions typically made here, top-down or collaboratively?', reading: '', ko: '이곳에서는 보통 결정이 하향식인가요, 협력적으로 이뤄지나요?', keyPhrase: 'top-down or collaboratively', altAnswers: ['top down or collaboratively'], tip: 'top-down = 위에서 아래로 내려오는 방식.' },
        { id: 'en-in-a-18-3', text: 'What does career growth look like for someone in this role?', reading: '', ko: '이 직무를 맡은 사람의 커리어 성장은 어떤 모습인가요?', keyPhrase: 'career growth', altAnswers: [], tip: '장기적으로 일할 생각이 있다는 신호도 됩니다.' },
        { id: 'en-in-a-18-4', text: 'How has the culture changed as the company has grown?', reading: '', ko: '회사가 성장하면서 문화는 어떻게 바뀌었나요?', keyPhrase: 'as the company has grown', altAnswers: [], tip: '성장 중인 회사에 특히 좋은 질문입니다.' },
        { id: 'en-in-a-18-5', text: 'What kind of person tends to thrive in this team?', reading: '', ko: '이 팀에서는 어떤 사람이 잘 성장하는 편인가요?', keyPhrase: 'tends to thrive', altAnswers: [], tip: 'thrive = 잘 자라다, 번창하다.' }
      ] },
      { day: 19, week: 4, weekTitle: '협상과 마무리', title: '인상적인 마무리', sentences: [
        { id: 'en-in-a-19-1', text: "I'd like to leave you with one thought about why I'm the right fit.", reading: '', ko: '제가 적임자인 이유에 대해 한 가지 생각을 남기고 싶습니다.', keyPhrase: 'leave you with one thought', altAnswers: [], tip: '마지막 발언 기회를 의도적으로 활용하는 표현입니다.' },
        { id: 'en-in-a-19-2', text: "You need someone who can build the team and deliver results at the same time, and that's exactly what I've done.", reading: '', ko: '팀을 만들면서 동시에 성과도 낼 사람이 필요하신데, 그게 바로 제가 해 온 일입니다.', keyPhrase: "that's exactly what I've done", altAnswers: ['that is exactly what I have done'], tip: '회사의 필요와 내 경험을 한 문장으로 연결합니다.' },
        { id: 'en-in-a-19-3', text: "I'm not just looking for a job; I'm looking for a mission I believe in.", reading: '', ko: '저는 단순히 일자리가 아니라 제가 믿는 사명을 찾고 있습니다.', keyPhrase: 'a mission I believe in', altAnswers: [], tip: 'not just A; B 구조로 진정성을 강조합니다.' },
        { id: 'en-in-a-19-4', text: 'If I join, my first ninety days would focus on listening and quick wins.', reading: '', ko: '입사하면 첫 90일은 경청과 빠른 성과에 집중하겠습니다.', keyPhrase: 'quick wins', altAnswers: [], tip: 'quick win = 빨리 낼 수 있는 작은 성과.' },
        { id: 'en-in-a-19-5', text: 'Thank you for such an engaging conversation.', reading: '', ko: '이렇게 흥미로운 대화를 나눠 주셔서 감사합니다.', keyPhrase: 'such an engaging conversation', altAnswers: [], tip: '면접을 "대화"로 표현하면 대등한 인상을 줍니다.' }
      ] },
      { day: 20, week: 4, weekTitle: '협상과 마무리', title: '결과 후속 대응 (합격·불합격 메일)', sentences: [
        { id: 'en-in-a-20-1', text: "I'm delighted to accept your offer and look forward to starting on March 1.", reading: '', ko: '제안을 기쁘게 수락하며 3월 1일 입사를 고대합니다.', keyPhrase: 'delighted to accept your offer', altAnswers: ['happy to accept your offer'], tip: '합격 수락 메일의 첫 문장입니다.' },
        { id: 'en-in-a-20-2', text: 'Could you send me the formal offer letter for my review?', reading: '', ko: '검토할 수 있도록 정식 오퍼 레터를 보내 주시겠어요?', keyPhrase: 'the formal offer letter', altAnswers: [], tip: '구두 합의는 꼭 서면으로 확인하세요.' },
        { id: 'en-in-a-20-3', text: "Thank you for letting me know, although I'm disappointed with the result.", reading: '', ko: '결과는 아쉽지만 알려 주셔서 감사합니다.', keyPhrase: 'Thank you for letting me know', altAnswers: [], tip: '불합격 통보에도 정중하게 답하면 다음 기회가 생깁니다.' },
        { id: 'en-in-a-20-4', text: "I'd appreciate any feedback that could help me in the future.", reading: '', ko: '앞으로 도움이 될 피드백을 주시면 감사하겠습니다.', keyPhrase: 'any feedback that could help me', altAnswers: [], tip: '피드백 요청은 성장 의지를 보여 줍니다.' },
        { id: 'en-in-a-20-5', text: 'Please keep me in mind for future opportunities.', reading: '', ko: '앞으로 기회가 있으면 저를 기억해 주세요.', keyPhrase: 'keep me in mind', altAnswers: [], tip: '관계를 이어 가는 마무리 문장입니다.' }
      ] }
    ]
  }
};
