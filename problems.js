/* ─────────────────────────────────────────────
   문제 데이터. 새 문제는 배열 맨 아래에 객체 하나만 추가하면 됩니다.
   - 수식은 String.raw`...` 안에 \( ... \) (인라인), $$ ... $$ (별행) 로 씁니다.
     String.raw 덕분에 역슬래시(\)를 한 번만 써도 됩니다.
   - date: 'YYYY-MM-DD' (한국 시간 기준, 이 날짜가 되어야 공개됨)
   - type: 'mc'(객관식, choices 5개, answer=1~5) | 'short'(주관식, answer=0~999)
   - fig(선택): 그래프 옵션 / svg(선택): 직접 만든 <svg> 문자열
   ───────────────────────────────────────────── */
window.PROBLEMS = [
   {
  date: '2026-12-24',
  type: 'short',
  source: '2024 7월 학평<br>공통 11번의 변형',
  q: String.raw`공차가 \(d\ (0\lt d\lt 1)\)인 등차수열 \(\{a_n\}\)이 다음 조건을 만족시킨다.
<div class="box">(가) \(a_4\)는 자연수이다.<br>
(나) 수열 \(\{a_n\}\)의 첫째항부터 제 \(n\)항까지의 합을 \(S_n\)이라 할 때, \(S_8=\dfrac{100}{3}\)이다.</div>
\(a_{10}\)의 값을 구하시오.`,
  answer: 6,
  solution: String.raw`\(a_4=a\)라 하면 \(a_5=a+d\)이므로
$$S_8=\frac{8(a_1+a_8)}{2}=4(a_4+a_5)=8a+4d$$
\(S_8=\dfrac{100}{3}\)이므로 양변을 \(4\)로 나누면
$$2a+d=\frac{25}{3}$$
\(2a\)는 정수이고 \(0\lt d\lt 1\)이므로 \(\dfrac{25}{3}=8+\dfrac{1}{3}\)에서
$$2a=8,\quad d=\frac{1}{3}$$
즉 \(a=4\), \(d=\dfrac{1}{3}\)이다.<br>
따라서
$$a_{10}=a_4+6d=4+2=6$$`
},
   {
  date: '2026-12-23',
  type: 'mc',
  source: '2025 6월 모평<br>공통 10번의 변형',
  q: String.raw`삼각형 ABC가 다음 조건을 만족할 때, \(\cos A\)의 값은?
<div class="box">(가) \(3\sin A=2\sin B\)<br>
(나) \(\cos B=\cos C\)</div>`,
  choices: [
    String.raw`\(\dfrac{4}{9}\)`,
    String.raw`\(\dfrac{5}{9}\)`,
    String.raw`\(\dfrac{2}{3}\)`,
    String.raw`\(\dfrac{7}{9}\)`,
    String.raw`\(\dfrac{8}{9}\)`
  ],
  answer: 4,
  solution: String.raw`세 변의 길이를 \(\overline{\mathrm{BC}}=a,\ \overline{\mathrm{AC}}=b,\ \overline{\mathrm{AB}}=c\)라 하자.<br>
(가)에서 사인법칙에 의해 \(3a=2b\)이고, (나)에서 \(\angle\mathrm{B}=\angle\mathrm{C}\)이므로 \(b=c\)이다.<br>
따라서 적당한 양수 \(k\)가 있어 \(a=2k,\ b=c=3k\)이다. 그러면
$$\cos A=\frac{9k^{2}+9k^{2}-4k^{2}}{2\cdot 3k\cdot 3k}=\frac{7}{9}$$`
},
   {
  date: '2026-12-22',
  type: 'mc',
  source: '2025 수능<br>공통 5번의 변형',
  q: String.raw`함수 \(f(x)=(x^{2}-1)(3x^{2}-x)\)에 대하여 \(f'(1)\)의 값은?`,
  choices: ['1', '2', '3', '4', '5'],
  answer: 4,
  solution: String.raw`곱의 미분법에 의해
$$f'(x)=2x(3x^{2}-x)+(x^{2}-1)(6x-1)$$
이때 덧셈 오른쪽 식은 \(x=1\)을 대입하면 \(0\)이 되므로
$$f'(1)=2(3-1)=4$$`
},
   {
  date: '2026-12-14',
  type: 'short',
  source: '2025 10월 학평<br>3번의 변형',
  q: String.raw`첫째항이 \(8\)이고 공비가 \(0\)이 아닌 등비수열 \(\{a_n\}\)이
$$2a_1a_3=a_2a_4$$
를 만족시킬 때, \(a_5\)의 값은?`,
  answer: 32,
  solution: String.raw`공비가 \(0\)이 아니므로 등비수열 \(\{a_n\}\)의 모든 항은 \(0\)이 아니다.<br>
\(a_2\)를 \(a_1\)로 나눈 값과 \(a_4\)를 \(a_3\)으로 나눈 값은 모두 공비 \(r\)과 같으므로, 주어진 식의 양변을 \(a_1a_3\)으로 나누면
$$2=\frac{a_2}{a_1}\times\frac{a_4}{a_3}=r\times r=r^{2}$$
따라서
$$a_5=a_1\times r^{4}=8\times 2^{2}=32$$`
},
   {
  date: '2026-12-20',
  type: 'mc',
  source: '',
  q: String.raw`직사각형 ABCD 안의 한 점 P에 대하여
$$\overline{\mathrm{AP}}=7,\quad \overline{\mathrm{BP}}=5,\quad \overline{\mathrm{CP}}=1$$
이다. 이때, \(\overline{\mathrm{DP}}\)의 길이는?`,
  choices: [String.raw`\(\sqrt{21}\)`, String.raw`\(\sqrt{22}\)`, String.raw`\(\sqrt{23}\)`, String.raw`\(2\sqrt{6}\)`, String.raw`\(5\)`],
  answer: 5,
  // 그림은 AP=7, BP=5, CP=1, DP=5가 되는 실제 좌표
  fig: {
    noax: 1, eq: 1, x: [-1.6, 7.4], y: [-0.7, 6.25],
    segs: [[0,0,5.764,0], [5.764,0,5.764,5.536], [5.764,5.536,0,5.536], [0,5.536,0,0],
           [4.964,0.6,0,5.536], [4.964,0.6,5.764,5.536], [4.964,0.6,5.764,0], [4.964,0.6,0,0]],
    pts: [[4.964,0.6]],
    tex: [[0,5.536,'\\mathrm{A}',-100,-100], [5.764,5.536,'\\mathrm{B}',0,-100],
          [5.764,0,'\\mathrm{C}',0,0], [0,0,'\\mathrm{D}',-100,0],
          [4.964,0.6,'\\mathrm{P}',-140,-80],
          [2.482,3.068,'7',-10,-90], [5.364,3.068,'5',-90,-50], [5.5,0.42,'1']]
  },
  solution: String.raw`{fig1}
P를 기준으로 세로, 가로로 보조선을 긋고 피타고라스 정리를 사용하면
$$\overline{\mathrm{AP}}^{2}+\overline{\mathrm{CP}}^{2}=\overline{\mathrm{BP}}^{2}+\overline{\mathrm{DP}}^{2}$$
$$\overline{\mathrm{DP}}^{2}=\overline{\mathrm{AP}}^{2}+\overline{\mathrm{CP}}^{2}-\overline{\mathrm{BP}}^{2}=49+1-25=25$$
$$\overline{\mathrm{DP}}=5$$`,
  solFigs: [{
    noax: 1, eq: 1, x: [-1.6, 7.4], y: [-0.7, 6.25],
    segs: [[0,0,5.764,0], [5.764,0,5.764,5.536], [5.764,5.536,0,5.536], [0,5.536,0,0],
           [4.964,0.6,0,5.536], [4.964,0.6,5.764,5.536], [4.964,0.6,5.764,0], [4.964,0.6,0,0],
           [4.964,0,4.964,5.536,1], [0,0.6,5.764,0.6,1]],
    pts: [[4.964,0.6]],
    tex: [[0,5.536,'\\mathrm{A}',-100,-100], [5.764,5.536,'\\mathrm{B}',0,-100],
          [5.764,0,'\\mathrm{C}',0,0], [0,0,'\\mathrm{D}',-100,0],
          [4.964,0.6,'\\mathrm{P}',-140,-80],
          [2.482,3.068,'7',-10,-90], [5.364,3.068,'5',-90,-50], [5.5,0.42,'1']]
  }]
},
   {
    date: '2026-12-21',
    type: 'mc',
    source: '2027 수능 <br> 공통 4번의 변형',
    q: String.raw`함수 \(y=f(x)\)의 그래프가 그림과 같다.
      {fig}
      \(\displaystyle\lim_{x\to 0+}f(x)+\lim_{x\to 1-}f(x)\)의 값은?`,
    choices: ['1', '2', '3', '4', '5'],
    answer: 2,   // 보기 번호
    solution: String.raw`주어진 함수의 그래프에서
      $$\lim_{x\to 0+}f(x)=0,\qquad \lim_{x\to 1-}f(x)=2$$
      이다. 따라서 두 값의 합은 \(0+2=2\)이다.`,
    fig: {
      x:[-4.5,4.6], y:[-0.9,4.6], eq:1,
      curves:[
        {f:x=>-x, t:[-4,-1]},
        {p:t=>[Math.cos(t), 2+Math.sin(t)], t:[Math.PI/2, Math.PI]},
        {f:x=>2*x, t:[0,1]},
        {f:x=>x,   t:[1,4]}
      ],
      segs:[[-1,0,-1,2,1],[1,0,1,2,1],[-1,1,1,1,1],[-1,2,1,2,1]],
      pts:[[-1,2],[0,0],[1,1]],
      holes:[[-1,1],[0,3],[1,2]],
      tex:[[-1,0,'-1',-65,0],[1,0,'1',-50,0],
           [0,1,'1',-100,-85],[0,2,'2',-100,-85],[0,3,'3',-100,-60],
           [4,4,'y=f(x)',-80,-120]]
    }
  },
   {
  date: '2026-12-19',
  type: 'sub',
  source: '',
  q: String.raw`\(\overline{\mathrm{AB}}=\overline{\mathrm{AC}}\)이고 \(\overline{\mathrm{BC}}=12\)인 이등변삼각형 ABC가 있다. 그림과 같이 삼각형 ABC의 내접원의 중심을 O라 하고, 내접원의 반지름의 길이가 3일 때, 삼각형 ABC의 둘레의 길이를 구하시오.`,
  fig: {
    noax: 1, eq: 1, x: [-8, 8], y: [-1.5, 9.2],
    curves: [{ p: t => [3 * Math.cos(t), 3 + 3 * Math.sin(t)], t: [0, 2 * Math.PI] }],
    segs: [[-6,0,6,0], [-6,0,0,8], [6,0,0,8], [0,3,0,0,1]],
    pts: [[0,3]],
    tex: [[0,8,'\\mathrm{A}',-50,-110],
          [-6,0,'\\mathrm{B}',-110,0], [6,0,'\\mathrm{C}',10,0],
          [0,3,'\\mathrm{O}',-130,-100], [0,1.5,'3',40,-50], [0,-0.2,'12',-50,0]]
  },
  answer: 32,
  solution: String.raw`\(\overline{\mathrm{AB}}=\overline{\mathrm{AC}}=x\)라 하면 삼각형 ABC의 둘레의 길이는 \(12+2x\)이므로 넓이는
$$\frac{1}{2}\cdot 3\cdot(12+2x)=18+3x$$
한편 꼭짓점 A에서 \(\overline{\mathrm{BC}}\)에 내린 수선의 길이는 \(\sqrt{x^{2}-36}\)이므로 넓이는
$$\frac{1}{2}\cdot 12\cdot\sqrt{x^{2}-36}=6\sqrt{x^{2}-36}$$
\(6\sqrt{x^{2}-36}=18+3x\)에서 \(2\sqrt{x^{2}-36}=x+6\)<br>
양변을 제곱하면 \(4x^{2}-144=x^{2}+12x+36\), 즉 \(x^{2}-4x-60=0\)<br>
\((x-10)(x+6)=0\)이고 \(x>0\)이므로 \(x=10\)<br>
따라서 둘레의 길이는 \(12+2\cdot 10=32\)`
},
   {
  date: '2026-12-15',
  type: 'mc',
  source: '2027 6월 모평<br>확률과 통계 25번의 변형',
  q: `두 사건 \\(A,\\ B\\)에 대하여
$$\\mathrm{P}(A\\cap B)=\\dfrac{1}{3},\\quad \\mathrm{P}(A\\cap B^{C})=\\dfrac{1}{3}$$
일 때, \\(\\mathrm{P}(A^{C})\\)의 값은?`,
  choices: ['\\(\\dfrac{1}{6}\\)', '\\(\\dfrac{1}{3}\\)', '\\(\\dfrac{1}{2}\\)', '\\(\\dfrac{2}{3}\\)', '\\(\\dfrac{5}{6}\\)'],
  answer: 2,
  solution: `$$\\mathrm{P}(A)=\\mathrm{P}(A\\cap B)+\\mathrm{P}(A\\cap B^{C})=\\dfrac{1}{3}+\\dfrac{1}{3}=\\dfrac{2}{3}$$
  $$\\mathrm{P}(A^{C})=1-\\mathrm{P}(A)=1-\\dfrac{2}{3}=\\dfrac{1}{3}$$
  정답: ②`
},
   {
  date: '2026-12-16',
  type: 'sub',
  source: '2026 수능<br>6번의 변형',
  q: `1보다 큰 두 실수 \\(a,\\ b\\)가
$$\\log_{a}b=3,\\quad \\log_{3}\\dfrac{b}{a}=4$$
를 만족시킬 때, \\(\\log_{3}ab\\)의 값은?`,
  answer: 8,
  solution: `\\(\\log_{a}b=3\\)에서 \\(\\log_{3}b=3\\log_{3}a\\)<br>
  $$\\log_{3}\\dfrac{b}{a}=\\log_{3}b-\\log_{3}a=3\\log_{3}a-\\log_{3}a=2\\log_{3}a=4$$
  \\(\\log_{3}a=2\\) (\\(a>1\\)이므로 \\(\\log_{3}a>0\\))<br>
  \\(\\log_{3}b=6\\)<br>
  따라서
  $$\\log_{3}ab=\\log_{3}a+\\log_{3}b=2+6=8$$
  정답: 8`
},
{
 date: '2026-12-17',
  type: 'mc',
  source: '2026 6월 모평<br>공통 9번의 변형',
  q: `함수 \\(f(x)=x^{2}+ax\\)에 대하여
$$\\int_{-3}^{3}(x+1)f(x)\\,dx=72+\\int_{-3}^{3}f(x)\\,dx$$
일 때, 상수 \\(a\\)의 값은?`,
  choices: ['\\(1\\)', '\\(2\\)', '\\(3\\)', '\\(4\\)', '\\(5\\)'],
  answer: 4,
  solution: `식을 정리하면
  $$\\int_{-3}^{3}xf(x)\\,dx=72$$
  \\(xf(x)=x^{3}+ax^{2}\\)이고, \\(x^{3}\\)은 홀함수, \\(ax^{2}\\)은 짝함수이므로 대칭성에 의해
  $$\\int_{-3}^{3}(x^{3}+ax^{2})\\,dx=2a\\int_{0}^{3}x^{2}\\,dx=72$$
  \\(\\displaystyle\\int_{0}^{3}x^{2}\\,dx=\\dfrac{1}{3}\\Big[x^{3}\\Big]_{0}^{3}=9\\)이므로
  $$2a\\times 9=72$$
  따라서 \\(a=4\\)<br>정답: ④`
},
{ date:'2026-12-18', type:'mc', points:4,
    source:'2026 9월 모평 <br> 12번의 변형',
    q:String.raw`상수 \(a\ (a>1)\)과 양수 \(t\)에 대하여 곡선 \(y=a^{x}\)과 두 직선 \(x=t,\ x=2t\)가 만나는 점을 각각 A, B라 하고, 점 B에서 \(x\)축에 내린 수선의 발을 C라 하자. \(\overline{\mathrm{AB}}=\overline{\mathrm{AC}}\)이고 삼각형 ACB의 넓이가 10일 때, \(t\)의 값은?`,
    choices:[String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(7\)`],
    answer:3,
    solution: String.raw`{fig1}
A\((t,\,a^{t})\), B\((2t,\,a^{2t})\), C\((2t,\,0)\)이다.<br>
\(\overline{\mathrm{AB}}=\overline{\mathrm{AC}}\)이므로 점 A는 선분 BC의 수직이등분선 위에 있다. 따라서 A의 \(y\)좌표는 B의 \(y\)좌표의 절반이다.<br>
\(a^{2t}=2a^{t}\)에서 \(a^{t}>0\)이므로 \(a^{t}=2\), 즉 \(\overline{\mathrm{BC}}=a^{2t}=4\)이다.<br>
점 A에서 직선 BC까지의 거리는 \(2t-t=t\)이므로 삼각형 ACB의 넓이는
$$\frac{1}{2}\times 4\times t=2t=10$$
따라서 \(t=5\)이다.`,
solFigs: [
  { x:[-1,12], y:[-0.8,4.8], h:280,
    curves:[{f:x=>Math.pow(2,x/5)}],
    segs:[[10,0,10,4],[5,2,10,4],[5,2,10,0],[5,0,5,2,1]],
    pts:[[5,2],[10,4]],
    tex:[[5,2,'\\mathrm{A}',-120,-110],[10,4,'\\mathrm{B}',-120,-100],[10,0,'\\mathrm{C}',10,0],
         [5,0,'t',-50,0],[10,0,'2t',-110,0],[11.2,3.8,'y=a^{x}',0,-50]]}
],
}
];
