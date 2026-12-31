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
  date: '2027-01-09',
  type: 'mc',
  source: '2025 10월 학평<br>미적 24번의 변형',
  q: String.raw`$$\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{n+k}$$
의 값은?`,
  choices: [String.raw`\(\ln\dfrac{3}{2}\)`, String.raw`\(\ln 2\)`, String.raw`\(\ln\dfrac{5}{2}\)`, String.raw`\(\ln 3\)`, String.raw`\(\ln\dfrac{7}{2}\)`],
  answer: 2,
  solution: String.raw`<b>직관적 풀이</b><br>
합을 나열하면
$$\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}$$
이고, \(y=\dfrac{1}{x}\)의 그래프와 함께 좌표평면에 나타내면 아래와 같다.
{fig1}
직사각형의 넓이의 합은 \(n\)이 커질수록 곡선 아래의 넓이에 근사한다. 정적분으로 넓이를 구하면
$$\int_{n}^{2n}\frac{1}{x}\,dx=\Big[\ln|x|\Big]_{n}^{2n}=\ln 2n-\ln n=\ln 2$$
이 값은 \(n\)과 상관없이 \(\ln 2\)이므로 \(n\to\infty\)일 때 합의 극한값은 \(\ln 2\)이다.<br><br>
<b>교과서적 풀이</b><br>
정적분과 급수의 합 사이의 관계를 이용하면
$$\lim_{n\to\infty}\sum_{k=1}^{n}\frac{1}{n+k}=\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^{n}\frac{1}{1+\dfrac{k}{n}}$$
$$=\int_{0}^{1}\frac{1}{1+x}\,dx=\Big[\ln|1+x|\Big]_{0}^{1}=\ln 2$$
정답: ②`,
  solFigs: [{
    noax: 1, x: [-0.8, 9.4], y: [-0.018, 0.2], h: 320,
    // 가로축의 0~n 구간은 물결(//)로 생략. 화면 좌표 u = x - 4 (n = 6)
    curves: [{ f: u => 1 / (u + 4), t: [1.4, 9] }],
    shade: { a: 2, b: 8, f: u => (u >= 5 && u < 7) ? 0 : 1 / (5 + Math.min(7, Math.floor(u))) },
    segs: [
      [-0.8,0,9.4,0,0,1], [0,-0.018,0,0.2,0,1],          // x축, y축
      [0.75,-0.006,1.0,0.006], [1.0,-0.006,1.25,0.006],  // 생략 표시
      [2,0,2,1/7], [2,1/7,3,1/7], [3,0,3,1/7],           // 첫째
      [3,1/8,4,1/8], [4,0,4,1/8],                        // 둘째
      [4,1/9,5,1/9], [5,0,5,1/9],                        // 셋째
      [7,0,7,1/12], [7,1/12,8,1/12], [8,0,8,1/12]        // 마지막
    ],
    tex: [
      [9.4,0,'x',-100,0], [0,0.2,'y',-100,0], [0,0,'\\mathrm{O}',-100,0],
      [2,0,'\\scriptstyle n',-50,0], [3,0,'\\scriptstyle n+1',-50,0],
      [4,0,'\\scriptstyle n+2',-50,0], [5,0,'\\scriptstyle n+3',-50,0],
      [7,0,'\\scriptstyle 2n-1',-50,0], [8,0,'\\scriptstyle 2n',-50,0],
      [2.5,1/14,'\\frac{1}{n+1}'], [3.5,1/16,'\\frac{1}{n+2}'],
      [4.5,1/18,'\\frac{1}{n+3}'], [7.5,1/24,'\\frac{1}{2n}'],
      [6,0.04,'\\cdots'],
      [2.3,0.165,'y=\\dfrac{1}{x}',0,-50]
    ]
  }]
},
   {
  date: '2027-01-05',
  type: 'mc',
  source: '2023 4월 학평<br>공통 5번의 변형',
  q: String.raw`\(0\)이 아닌 모든 실수 \(h\)에 대하여 다항함수 \(f(x)\)에서 \(x\)의 값이 \(1\)에서 \(1+h\)까지 변할 때의 평균변화율이 \(h^{2}+2h+5\)일 때, \(f'(1)\)의 값은?`,
  choices: ['1', '2', '3', '4', '5'],
  answer: 5,
  solution: String.raw`미분계수 \(f'(1)\)은 주어진 평균변화율의 \(h\to 0\)일 때의 극한값이므로
$$f'(1)=\lim_{h\to 0}\left(h^{2}+2h+5\right)=5$$
정답: ⑤`
},
   {
  date: '2027-01-04',
  type: 'mc',
  source: '2026 5월 학평<br>공통 5번의 변형',
  q: String.raw`원점을 지나는 곡선 \(y=2^{x+a}+b\)의 점근선이 직선 \(y=-2\)일 때, \(a+b\)의 값은? (단, \(a\)와 \(b\)는 상수이다.)`,
  choices: [String.raw`\(-1\)`, String.raw`\(-2\)`, String.raw`\(-3\)`, String.raw`\(-4\)`, String.raw`\(-5\)`],
  answer: 1,
  solution: String.raw`지수함수 \(y=2^{x}\)의 그래프의 점근선은 직선 \(y=0\)이다.<br>
평행이동한 곡선의 점근선이 직선 \(y=-2\)이므로 그래프는 아래로 \(2\)만큼 움직였다. 따라서 \(b=-2\)이고, 곡선의 방정식은
$$y=2^{x+a}-2$$
이 곡선이 원점을 지나므로
$$0=2^{a}-2,\qquad a=1$$
따라서 
$$a+b=1+(-2)=-1$$
곡선 \(y=2^{x+1}-2\)의 그래프를 참고하면 다음과 같다.
{fig1}

정답: ①`,
  solFigs: [{
    eq: 1, x: [-5, 5], y: [-3, 5],
    curves: [{ f: x => Math.pow(2, x + 1) - 2 }],
    segs: [[-5,-2,5,-2,1]],
    pts: [[0,0]],
    tex: [[1.2, 2.6, 'y=2^{x+1}-2', 10, -50],
          [3, -2, 'y=-2', -50, 0]]
  }]
},
   {
  date: '2027-01-03',
  type: 'mc',
  source: '2026 3월 고1 학평<br>16번의 변형',
  q: String.raw`그림과 같이 한 변의 길이가 \(2\)인 두 정육각형 \(\mathrm{ABCDEF}\), \(\mathrm{AGHIJK}\)가 있다. 점 \(\mathrm{G}\)가 정육각형 \(\mathrm{ABCDEF}\)의 내부에 있고 \(\angle\mathrm{BAG}=45^{\circ}\)일 때, 삼각형 \(\mathrm{AFH}\)의 넓이는?
{fig}`,
  choices: [String.raw`\(\sqrt{5}\)`, String.raw`\(\sqrt{6}\)`, String.raw`\(\sqrt{7}\)`, String.raw`\(2\sqrt{2}\)`, String.raw`\(3\)`],
  answer: 2,
  solution: String.raw`{fig1}
두 정육각형의 내각의 크기가 같으므로 \(\angle\mathrm{GAK}=\angle\mathrm{FAB}\)이다. 여기서 공통인 부분인 \(\angle\mathrm{FAG}\)를 빼면 \(\angle\mathrm{FAK}=\angle\mathrm{BAG}\)이므로
$$\angle\mathrm{FAK}=45^{\circ}$$
점 \(\mathrm{F}\)에서 두 직선 \(\mathrm{AK}\), \(\mathrm{AH}\)에 수선을 내리고, \(\mathrm{AH}\)에 내린 수선의 발을 \(\mathrm{L}\)이라 하자.<br>
\(\angle\mathrm{HAK}=90^{\circ}\)이므로 작은 정사각형이 생긴다. 이 정사각형의 대각선 \(\mathrm{AF}\)의 길이가 \(2\)이므로
$$\overline{\mathrm{FL}}=\sqrt{2}$$
\(\overline{\mathrm{AH}}=2\sqrt{3}\)이므로 삼각형 \(\mathrm{AFH}\)의 넓이는
$$\frac{1}{2}\times\overline{\mathrm{AH}}\times\overline{\mathrm{FL}}=\frac{1}{2}\times 2\sqrt{3}\times\sqrt{2}=\sqrt{6}$$
정답: ②`,
  ...(() => {
    const rad = d => d*Math.PI/180;
    const P = (r,d) => [r*Math.cos(rad(d)), r*Math.sin(rad(d))];
    const add = (p,q) => [p[0]+q[0], p[1]+q[1]];
    const A = [0,0], B = [2,0], C = add(B,P(2,60)), D = add(C,P(2,120)),
          E = add(D,P(2,180)), F = P(2,120);
    const G = P(2,45), H = add(G,P(2,105)), I = add(H,P(2,165)),
          J = add(I,P(2,225)), K = P(2,165);
    const s = (p,q) => [...p,...q];
    const line = (p,q,x) => p[1] + (q[1]-p[1])*(x-p[0])/(q[0]-p[0]);
    const arc = (r,d0,d1) => ({ p: t => P(r,t), t: [d0,d1] });
    // AB의 길이를 나타내는 점선 호
    const dim = [];
    const dy = x => -0.3*x*(2-x);
    [[0,0.8],[1.2,2]].forEach(([a,b]) => {
      for (let i=0; i<11; i+=2) {
        const x1 = a+(b-a)*i/11, x2 = a+(b-a)*(i+1)/11;
        dim.push([x1,dy(x1),x2,dy(x2)]);
      }
    });
    const make = sol => {
      const L = P(Math.SQRT2,75), M = P(Math.SQRT2,165);
      return {
        noax: 1, eq: 1, x: [-2.9,3.5], y: [-0.65,4.35],
        shade: { a: F[0], b: H[0], f: x => line(F,H,x), g: x => x < 0 ? line(F,A,x) : line(A,H,x) },
        curves: [arc(0.4,0,45), ...(sol ? [arc(0.4,120,165)] : [])],
        segs: [
          s(A,B), s(B,C), s(C,D), s(D,E), s(E,F), s(F,A),
          s(A,G), s(G,H), s(H,I), s(I,J), s(J,K), s(K,A),
          s(A,H), s(F,H), ...dim,
          ...(sol ? [[...F,...M,1], [...F,...L,1]] : [])
        ],
        ra: sol ? [
          [...L, ...P(1,255), ...P(1,165)],
          [...M, ...P(1,345), ...P(1,75)]
        ] : [],
        tex: [
          [...A,'\\mathrm{A}',-50,10],   [...B,'\\mathrm{B}',-20,10],
          [...C,'\\mathrm{C}',0,-50],    [...D,'\\mathrm{D}',0,-80],
          [...E,'\\mathrm{E}',-110,-80],  [...F,'\\mathrm{F}',-110,-50],
          [...G,'\\mathrm{G}',0,-50],    [...H,'\\mathrm{H}',10,-20],
          [...I,'\\mathrm{I}',-90,-90],  [...J,'\\mathrm{J}',-110,-50],
          [...K,'\\mathrm{K}',-100,-30],
          [...P(0.75,22.5),'45^{\\circ}'],
          [1,-0.3,'2'],
          ...(sol ? [[...P(0.75,142.5),'45^{\\circ}'], [...L,'\\mathrm{L}',10,-50]] : [])
        ]
      };
    };
    return { fig: make(false), solFigs: [make(true)] };
  })()
},
   {
  date: '2027-01-02',
  type: 'mc',
  source: '2024 9월 고1 학평<br>15번의 변형',
  q: String.raw`\(x\)에 대한 삼차방정식
$$x^{3}+3x^{2}+(a-4)x-a=0$$
의 서로 다른 실근의 개수가 \(2\)가 되도록 하는 모든 실수 \(a\)의 값의 합은?`,
  choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`],
  answer: 2,
  solution: String.raw`주어진 삼차방정식은 \(x=1\)을 해로 가진다. 이를 이용해 인수분해하면
$$(x-1)(x^{2}+4x+a)=0$$
서로 다른 실근의 개수가 \(2\)이므로 삼차방정식은 중근을 가진다.<br><br>
<b>경우 1) 중근이 \(1\)일 때</b><br>
\(x^{2}+4x+a=0\)이 \(x=1\)을 해로 가지므로, \(x=1\)을 대입한 값이 \(0\)이 된다.
$$1+4+a=0,\qquad a=-5$$
<b>경우 2) 중근이 \(1\)이 아닐 때</b><br>
\(x^{2}+4x+a=0\)이 중근을 가져야 한다. 따라서 이차식이 완전제곱 꼴이어야 하고, \(a=4\)일 때 \((x+2)^{2}\)이 된다.<br>
(또는 판별식 \(D=16-4a=0\)을 이용해 \(a\)를 찾을 수 있다.)<br><br>
따라서 조건을 만족시키는 모든 실수 \(a\)의 값의 합은
$$-5+4=-1$$
정답: ②`
},
{
  date: '2027-01-01',
  type: 'short',
  source: '2024 수능<br>공통 15번의 변형',
  q: String.raw`첫째항이 자연수인 수열 \(\{a_n\}\)이 모든 자연수 \(n\)에 대하여
$$a_{n+1}=\begin{cases} 2^{a_n} & (a_n\text{이 홀수인 경우}) \\[4pt] \dfrac{1}{2}a_n & (a_n\text{이 짝수인 경우}) \end{cases}$$
를 만족할 때, \(a_7=1\)이 되도록 하는 모든 \(a_1\)의 값의 합은?`,
  answer: 105,
  solution: String.raw`점화식에 따라 수열이 어떻게 흘러가는지 경우를 나누어 살펴보자.<br><br>
<b>경우 1) \(2\)의 거듭제곱</b><br>
절반씩 값이 줄어들다가 \(1\)이 된 이후는 \(1\)과 \(2\)를 반복한다.<br>
<b>경우 2) 홀수</b><br>
즉시 \(2\)의 거듭제곱이 된 뒤 경우 1)과 동일하게 진행한다.<br>
<b>경우 3) \(2\)의 거듭제곱이 아닌 짝수</b><br>
\(2^{k}p\) 꼴이다.(\(k\)는 자연수, \(p\)는 \(1\)이 아닌 홀수.) 절반씩 값이 줄어들다가 \(p\)가 된 이후는 경우 2)와 동일하게 진행한다.<br><br>
이를 도식화하면 아래와 같다.
{fig1}
\(1\)이 한 칸씩 건너뛰며 반복한다는 점을 생각하면, 아래 그림에서 옅은 회색으로 칠해진 열을 첫째항으로 잡고 출발하면 \(a_7=1\)이 됨을 알 수 있다.
{fig2}
색칠된 부분 속 수들이 조건을 만족하는 자연수들이므로, 이들을 모두 합하면
$$64+16+4+1+5+3+12=105$$`,
  ...(() => {
    const X = c => 56 + c*40;    // 세로줄 위치 (간격 일정)
    const Y = r => 22 + r*40;    // 가로줄 위치 (간격 일정)
    const LEN = 20;              // 모든 화살표의 길이
    const make = (id, shade) => {
      let s = `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9" style="fill:none;stroke:var(--ink);stroke-width:1.3"/></marker></defs>`;
      if (shade) [2,4,6,8,10].forEach(c => s += `<rect x="${X(c)-18}" y="0" width="36" height="364" style="fill:var(--shade)"/>`);
      const text = (v,x,y) => s += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" style="fill:var(--ink);font-size:22px;font-family:'Times New Roman',serif">${v}</text>`;
      const arrow = (p,q) => {
        const x1 = X(p[1]), y1 = Y(p[2]), x2 = X(q[1]), y2 = Y(q[2]);
        const len = y1 === y2 ? LEN*Math.SQRT1_2 : LEN;   // 가로는 사선의 가로 길이만큼
        const mx = (x1+x2)/2, my = (y1+y2)/2, k = len/2/Math.hypot(x2-x1, y2-y1);
        const hx = (x2-x1)*k, hy = (y2-y1)*k;
        s += `<line x1="${mx-hx}" y1="${my-hy}" x2="${mx+hx}" y2="${my+hy}" style="stroke:var(--ink);stroke-width:1" marker-end="url(#${id})"/>`;
      };
      // [수, 세로줄 번호, 가로줄 번호]
      const main = [[256,0,0],[128,1,1],[64,2,2],[32,3,3],[16,4,4],[8,5,5],[4,6,6],[2,7,7],[1,8,8],[2,9,7],[1,10,8]];
      const branches = [
        [[7,0,2], main[1]],
        [[20,0,4],[10,1,4],[5,2,4], main[3]],
        [[48,0,6],[24,1,6],[12,2,6],[6,3,6],[3,4,6], main[5]]
      ];
      [main, ...branches.map(b => b.slice(0,-1))].forEach(c => c.forEach(([v,i,j]) => text(v, X(i), Y(j))));
      [main, ...branches].forEach(c => c.slice(1).forEach((q,n) => arrow(c[n], q)));
      text('…', X(0)-36, Y(3)); text('…', X(10)+28, Y(8));
      return `<svg viewBox="0 0 505 364" role="img" style="display:block;width:100%;max-width:505px;height:auto;margin:1rem auto">${s}</svg>`;
    };
    return { solFigs: [make('seq1', false), make('seq2', true)] };
  })()
},
{
  date: '2026-12-31',
  type: 'short',
  source: '2025 9월 모평<br>공통 14번의 변형',
  q: String.raw`곡선 \(y=3^{x}\) 위의 두 점 A, B가 다음 조건을 만족한다.
<div class="box">(가) 직선 AB의 기울기는 \(4\)이다.<br>
(나) \(\overline{\mathrm{AB}}=\sqrt{17}\)</div>
중심이 직선 \(y=x\) 위에 있고 두 점 A, B를 지나는 원이 곡선 \(y=\log_{3}x\)와 만나는 두 점의 \(x\)좌표 중 큰 값을 \(x_1\)이라 하자. \(x_1\)의 값을 구하여라.`,
  answer: 6,
  solution: String.raw`{fig1}
상자 속 조건에서 가로 \(1\), 세로 \(4\)이고 빗변이 \(\sqrt{17}\)인 직각삼각형을 그릴 수 있다.<br>
A의 \(x\)좌표를 \(t\)라 하면 B의 \(x\)좌표는 \(t+1\)이다. 각 점의 \(y\)좌표는 \(3^{t},\ 3^{t+1}\)이고, 그 차이가 직각삼각형의 높이인 \(4\)이므로
$$3^{t}+4=3^{t+1}=3\cdot 3^{t}$$
$$\therefore\ 3^{t}=2$$
따라서 A와 B의 \(y\)좌표는 각각 \(2,\ 6\)이다.<br><br>
한편, \(y=\log_{3}x\)의 그래프는 \(y=3^{x}\)의 그래프와 직선 \(y=x\)에 대하여 대칭이다.
{fig2}
문제에 설명된 원을 그리면 대칭성에 의해 \(x_1\)은 B의 \(y\)좌표와 같다. 따라서
$$x_1=6$$`,
  ...(() => {
    const a = Math.log(2)/Math.log(3), b = a + 1;   // A, B의 x좌표
    const c = (b*b - a*a + 32)/10;                  // 원의 중심 (c, c)
    const R = Math.hypot(c - a, c - 2);
    const exp = { f: x => Math.pow(3, x) };
    return { solFigs: [
      {
        eq: 1, x: [-4, 5], y: [-0.8, 7.5],
        curves: [exp],
        segs: [
          [a,2,b,6], [a,2,b,2,1],
          [a,0,a,2,1], [b,0,b,6,1],      // 세로 점선
          [0,2,a,2,1], [0,6,b,6,1]       // 가로 점선
        ],
        ra: [[b,2, -1,0, 0,1]],
        pts: [[a,2], [b,6]],
        tex: [
          [a,2,'\\mathrm{A}',-120,-90], [b,6,'\\mathrm{B}',-20,-100],
          [a+0.5,2,'1',-50,0], [b,4,'4',0,-50],
          [a+0.5,4,'\\sqrt{17}',-110,-60],
          [a,0,'t',-50,0], [b,0,'t+1',-50,0],
          [0,2,'3^{t}',-100,-50], [0,6,'3^{t+1}',-100,-50],
          [1.83,7.3,'y=3^{x}',0,-50]
        ]
      },
      {
        eq: 1, x: [-1.5, 8.5], y: [-1.5, 7.5],
        curves: [
          exp,
          { f: x => Math.log(x)/Math.log(3), t: [0.01, 8.5] },
          { p: t => [c + R*Math.cos(t), c + R*Math.sin(t)], t: [0, 2*Math.PI] }
        ],
        segs: [[-1.5,-1.5,7.5,7.5,1], [6,0,6,b,1], [0,6,b,6,1]],
        pts: [[a,2], [b,6], [2,a], [6,b]],
        tex: [
          [a,2,'\\mathrm{A}',-120,-70], [b,6,'\\mathrm{B}',-110,-100],
          [2,a,"\\mathrm{A'}",-20,0], [6,b,"\\mathrm{B'}",10,-10],
          [6,0,'x_1',-50,10],
          [0,6,'6',-100,-50],
          [1.83,7.3,'y=3^{x}',0,-50],
          [7.4,1.82,'y=\\log_{3}x',-30,-120],
          [7.3,7.3,'y=x',0,-20]
        ]
      }
    ]};
  })()
},
{
  date: '2026-12-29',
  type: 'short',
  source: '2024 6월 모평<br>공통 19번의 변형',
  q: String.raw`두 자연수 \(a,\ b\)에 대하여 함수 \(f(x)=a\sin bx-6+a\)가 다음 조건을 만족할 때, \(a+b\)의 값을 구하시오.
<div class="box">(가) 모든 실수 \(x\)에 대하여 \(f(x)\le 0\)이다.<br>
(나) \(0\le x\lt 2\pi\)일 때, \(x\)에 대한 방정식 \(f(x)=0\)의 서로 다른 실근의 개수는 \(3\)이다.</div>`,
  answer: 6,
  solution: String.raw`상자 속 조건을 정리하면, \(y=f(x)\)의 그래프는 \(x\)축 하단에 있으면서 \(0\le x\lt 2\pi\)에서 \(x\)축과 \(3\)번 접하는 모양이다.
{fig1}
\(\sin\) 함수의 최댓값이 \(1\)이므로 \(f(x)\)의 최댓값은 \(a-6+a\)이다. 이 값이 \(0\)이므로 \(a=3\)이다.<br>
한편, \(f(x)\)가 \(0\le x\lt 2\pi\)에서 \(x\)축과 \(3\)번 접하려면 구간 안에서 파형이 \(3\)번 반복해야 하므로, 주기가 \(2\pi\div 3\)이다. 따라서 \(b=3\).
$$\therefore\ a+b=3+3=6$$`,
  solFigs: [{
    x: [-0.7, 7.3], y: [-7.5, 1.5], h: 320,
    curves: [{ f: x => 3 * Math.sin(3 * x) - 3, t: [0, 2 * Math.PI] }],
    segs: [[0,-6,2*Math.PI,-6,1], [2*Math.PI,0,2*Math.PI,-3,1]],
    pts: [[Math.PI/6,0], [5*Math.PI/6,0], [3*Math.PI/2,0]],
    tex: [
      [0,-3,'-3',-100,-50], [0,-6,'-6',-100,-50],
      [Math.PI/6,0,'\\frac{\\pi}{6}',-50,-100],
      [5*Math.PI/6,0,'\\frac{5\\pi}{6}',-50,-100],
      [3*Math.PI/2,0,'\\frac{3\\pi}{2}',-50,-100],
      [2*Math.PI,0,'2\\pi',-50,-100],
      [6.3,-2,'y=f(x)',-50,-50]
    ]
  }]
},
   {
  date: '2026-12-28',
  type: 'short',
  source: '2023 3월 학평<br>공통 17번의 변형',
  q: String.raw`직선 \(y=4x+6\)이 곡선 \(y=2x^{4}-4x+k\)에 접할 때, 상수 \(k\)의 값을 구하시오.`,
  answer: 12,
  solution: String.raw`주어진 곡선의 방정식을 미분하면
$$y'=8x^{3}-4$$
접선의 기울기가 \(4\)이므로 \(8x^{3}-4=4\)를 풀어 \(x=1\)을 얻는다.<br>
\(x=1\)일 때 접선 \(y=4x+6\)은 점 \((1,\,10)\)을 지나는데, 이 점이 접점이므로 곡선의 방정식에 대입해 \(k\)를 구하면
$$10=2-4+k$$
$$\therefore\ k=12$$`
},
   {
  date: '2026-12-30',
  type: 'mc',
  source: '2027 수능<br>확률과 통계 27번의 변형',
  q: String.raw`정규분포 \(\mathrm{N}(1,\,\sigma^{2})\)을 따르는 확률변수 \(X\)에 대하여
<div class="row">
<div>$$\mathrm{P}\left(\frac{3}{2}\sigma\le X\le 2\sigma\right)=0.044$$
일 때, \(\mathrm{P}\left(X\ge\dfrac{9}{7}\right)\)의 값을 오른쪽 표준정규분포표를 이용하여 구한 것은? (단, \(\sigma\)는 양수이다.)</div>
<table class="ztb">
<tr><th>\(z\)</th><th>\(\mathrm{P}(0\le Z\le z)\)</th></tr>
<tr><td>\(0.5\)</td><td>\(0.1915\)</td></tr>
<tr><td>\(1.0\)</td><td>\(0.3413\)</td></tr>
<tr><td>\(1.5\)</td><td>\(0.4332\)</td></tr>
<tr><td>\(2.0\)</td><td>\(0.4772\)</td></tr>
<tr><td>\(2.5\)</td><td>\(0.4938\)</td></tr>
</table>
</div>`,
  choices: ['0.0062', '0.0228', '0.0668', '0.1587', '0.3085'],
  answer: 4,
  solution: String.raw`표에서 \(z=2.0\)과 \(z=1.5\)일 때의 값의 차가 정확히 \(0.044\)이다.
$$\mathrm{P}(1.5\le Z\le 2)=0.4772-0.4332=0.044$$
이를 역표준화하면
$$\mathrm{P}\left(1+\frac{3}{2}\sigma\le X\le 1+2\sigma\right)=0.044$$
조건의 구간 \(\left[\dfrac{3}{2}\sigma,\ 2\sigma\right]\)는 이 구간과 길이가 같고 확률도 같다. 두 구간이 일치할 수는 없으므로, 두 구간은 평균 \(1\)에 대하여 대칭이다.
$$\left[\frac{3}{2}\sigma,\ 2\sigma\right]=\left[1-2\sigma,\ 1-\frac{3}{2}\sigma\right]$$
\(\dfrac{3}{2}\sigma=1-2\sigma\)에서 \(1=\dfrac{7}{2}\sigma\), 즉 \(\sigma=\dfrac{2}{7}\)이다.<br>
따라서
$$\mathrm{P}\left(X\ge\frac{9}{7}\right)=\mathrm{P}(X\ge 1+\sigma)=0.5-\mathrm{P}(0\le Z\le 1)$$
$$=0.5-0.3413=0.1587$$
정답: ④`
},
  {
  date: '2026-12-27',
  type: 'mc',
  source: '2027 수능<br>기하 27번의 변형',
  q: String.raw`그림과 같이 한 변의 길이가 \(4\)인 정육각형을 밑면으로 하는 육각기둥 \(\mathrm{ABCDEF}\text{-}\mathrm{GHIJKL}\)이 있다. 선분 \(\mathrm{EF}\)의 중점 \(\mathrm{M}\)에 대하여 삼각형 \(\mathrm{MGI}\)의 넓이가 \(14\sqrt{3}\)일 때, 육각기둥의 높이는?
{fig}`,
  choices: [String.raw`\(2\sqrt{6}\)`, String.raw`\(5\)`, String.raw`\(\sqrt{26}\)`, String.raw`\(3\sqrt{3}\)`, String.raw`\(2\sqrt{7}\)`],
  answer: 1,
  solution: String.raw`\(\mathrm{M}\)에서 \(\mathrm{LK}\)에 내린 수선의 발을 \(\mathrm{N}\), \(\mathrm{GI}\)에 내린 수선의 발을 \(\mathrm{P}\)라 하자.
{fig1}
\(\mathrm{N}\)은 \(\mathrm{LK}\)의 중점이고, 삼수선의 정리에 의해 \(\mathrm{NP}\)는 \(\mathrm{GI}\)에 수직이며 삼각형 \(\mathrm{MNP}\)는 직각삼각형이다.<br>
밑면인 정육각형 \(\mathrm{GHIJKL}\)에 집중하자.
{fig2}
\(\overline{\mathrm{GI}}\)의 길이는 삼각형 \(\mathrm{GHI}\)에서 코사인법칙에 의해
$$\overline{\mathrm{GI}}^{2}=4^{2}+4^{2}-2\cdot 4\cdot 4\cos 120^{\circ}=48,\quad \overline{\mathrm{GI}}=4\sqrt{3}$$
그러면 삼각형 \(\mathrm{MGI}\)의 넓이가 \(14\sqrt{3}\)이므로
$$\overline{\mathrm{MP}}=\frac{2\times 14\sqrt{3}}{\overline{\mathrm{GI}}}=\frac{28\sqrt{3}}{4\sqrt{3}}=7$$
\(\mathrm{L}\)에서 \(\mathrm{PN}\)에 내린 수선의 발을 \(\mathrm{Q}\)라 하자.<br>
\(\overline{\mathrm{PQ}}\)의 길이는 \(\overline{\mathrm{GL}}\)과 같아서 \(4\), \(\overline{\mathrm{QN}}\)의 길이는 삼각형 \(\mathrm{LNQ}\)에서 특수각을 쓰면 \(1\)이다.
$$\overline{\mathrm{PN}}=\overline{\mathrm{PQ}}+\overline{\mathrm{QN}}=4+1=5$$
직각삼각형 \(\mathrm{MNP}\)에 피타고라스 정리를 쓰면
$$\overline{\mathrm{MN}}=\sqrt{7^{2}-5^{2}}=2\sqrt{6}$$
따라서 육각기둥의 높이는 \(2\sqrt{6}\)이다.<br>
정답: ①`,
  ...(() => {
    const R = 4, h = 2*Math.sqrt(6);
    const e = 24*Math.PI/180, a0 = 134;
    const V = k => { const t = (a0 + 60*k)*Math.PI/180; return [R*Math.cos(t), R*Math.sin(t)]; };
    const pr = ([u,v], z) => [u, z*Math.cos(e) + v*Math.sin(e)];
    const top = [0,1,2,3,4,5].map(k => pr(V(k), h));
    const bot = [0,1,2,3,4,5].map(k => pr(V(k), 0));
    const [A,B,C,D,E,F] = top, [G,H,I,J,K,L] = bot;
    const M = [(E[0]+F[0])/2, (E[1]+F[1])/2];
    const g = V(0), i2 = V(2), n2 = [(V(4)[0]+V(5)[0])/2, (V(4)[1]+V(5)[1])/2];
    const dx = i2[0]-g[0], dy = i2[1]-g[1];
    const t = ((n2[0]-g[0])*dx + (n2[1]-g[1])*dy)/(dx*dx+dy*dy);
    const N = pr(n2, 0), P = pr([g[0]+t*dx, g[1]+t*dy], 0);
    const line = (p,q) => x => p[1] + (q[1]-p[1])*(x-p[0])/(q[0]-p[0]);
    const s = (p,q) => [...p,...q], d = (p,q) => [...p,...q,1];
    const unit = (p,q) => { const x=q[0]-p[0], y=q[1]-p[1], n=Math.hypot(x,y); return [x/n,y/n]; };
    const make = sol => ({
      noax: 1, eq: 1, x: [-4.8,4.8], y: [-2.3,6.8],
      shade: { a: G[0], b: M[0], f: line(G,M), g: x => x < I[0] ? line(G,I)(x) : line(I,M)(x) },
      segs: [
        s(A,B), s(B,C), s(C,D), s(D,E), s(E,F), s(F,A),
        s(B,H), s(C,I), s(D,J), s(E,K),
        s(H,I), s(I,J), s(J,K),
        s(G,I), s(I,M), s(G,M),
        d(A,G), d(F,L), d(G,H), d(G,L), d(L,K),
        ...(sol ? [d(M,N), d(N,P), s(M,P)] : [])
      ],
      ra: [[...L, ...unit(L,G), 0,1], [...L, ...unit(L,K), 0,1]],
      tex: [
        [...A,'\\mathrm{A}',-50,-100], [...B,'\\mathrm{B}',-100,-50],
        [...C,'\\mathrm{C}',-50,-100], [...D,'\\mathrm{D}',-80,-100],
        [...E,'\\mathrm{E}',0,-70],    [...F,'\\mathrm{F}',-50,-100],
        [...G,'\\mathrm{G}',-100,-70], [...H,'\\mathrm{H}',-100,-50],
        [...I,'\\mathrm{I}',-50,0],    [...J,'\\mathrm{J}',-50,0],
        [...K,'\\mathrm{K}',0,-50],    [...L,'\\mathrm{L}',-50,0],
        [...M,'\\mathrm{M}',0,-100],
        ...(sol ? [[...N,'\\mathrm{N}',-50,20], [...P,'\\mathrm{P}',-50,-110]] : [])
      ]
    });

    // 풀이 2: 밑면 정육각형 GHIJKL (2차원, 시계방향 90° 회전)
    const r3 = Math.sqrt(3);
    const rot = ([x,y]) => [y,-x];                       // 시계방향 90° 회전
    const g2 = rot([-2*r3,-2]), h2 = rot([0,-4]), i3 = rot([2*r3,-2]),
          j2 = rot([2*r3,2]),   k2 = rot([0,4]),  l2 = rot([-2*r3,2]);
    const n3 = rot([-r3,3]), p3 = rot([-r3,-2]), q3 = rot([-r3,2]);
    const hex = {
      noax: 1, eq: 1, x: [-4.8,4.8], y: [-4.8,4.8],
      segs: [
        s(g2,h2), s(h2,i3), s(i3,j2), s(j2,k2), s(k2,l2), s(l2,g2),
        s(g2,i3), s(p3,n3), s(l2,q3)
      ],
      ra: [[...p3, 0,-1, 1,0], [...q3, 0,1, -1,0]],
      tex: [
        [...g2,'\\mathrm{G}',-110,-90], [...h2,'\\mathrm{H}',-110,-50],
        [...i3,'\\mathrm{I}',-110,0],   [...j2,'\\mathrm{J}',10,0],
        [...k2,'\\mathrm{K}',10,-50],   [...l2,'\\mathrm{L}',10,-90],
        [...n3,'\\mathrm{N}',10,-90],   [...p3,'\\mathrm{P}',-120,-70],
        [...q3,'\\mathrm{Q}',10,10]
      ]
    };
    return { fig: make(false), solFigs: [make(true), hex] };
  })()
},
   {
  date: '2026-12-26',
  type: 'mc',
  source: '2025 10월 고1 학평<br>13번의 변형',
  q: String.raw`\(x\)에 대한 연립부등식
$$\begin{cases} x^{2}\ge 9n^{2} \\ x^{2}-nx-12n^{2}\le 0 \end{cases}$$
을 만족시키는 정수 \(x\)의 개수가 \(10\)이 되도록 하는 자연수 \(n\)의 값은?`,
  choices: [String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`],
  answer: 3,
  solution: String.raw`첫 번째 부등식 \(x^{2}\ge 9n^{2}\)을 풀면
$$x\le -3n\quad\text{또는}\quad x\ge 3n$$
두 번째 부등식은 인수분해하면 \((x+3n)(x-4n)\le 0\)이므로
$$-3n\le x\le 4n$$
두 부등식을 모두 만족시키는 \(x\)의 범위는
$$x=-3n\quad\text{또는}\quad 3n\le x\le 4n$$
\(3n\) 이상 \(4n\) 이하인 정수의 개수는 \(n+1\)이고, 여기에 \(x=-3n\)을 더하면 두 조건을 모두 만족하는 정수 \(x\)의 개수는 \(n+2\)이다.<br>
\(n+2=10\)이므로 \(n=8\)`
},
   {
 date: '2026-12-25',
  type: 'mc',
  source: '2024 5월 학평<br>공통 14번의 변형',
  q: String.raw`최고차항의 계수가 \(1\)인 삼차함수 \(f(x)\)와 실수 \(t\)에 대하여 곡선 \(y=f(x)\) 위의 점 \((t,\,f(t))\)에서의 접선의 \(y\)절편을 \(g(t)\)라 하자. 두 함수 \(f(x)\), \(g(t)\)가 다음 조건을 만족한다.
<div class="box">\(f(k)=g(k)=0\)을 만족시키는 실수 \(k\)의 개수는 \(2\)이다.</div>
\(f(x)\)가 \(x=-1\)에서 극솟값을 가질 때, \(g(-1)\)의 값은?`,
  choices: [String.raw`\(-1\)`, String.raw`\(-2\)`, String.raw`\(-3\)`, String.raw`\(-4\)`, String.raw`\(-5\)`],
  answer: 4,
  solution: String.raw`\(f(k)=g(k)=0\)을 좌표평면에서 표현하면, \(y=f(x)\)가 \((k,\,0)\)을 지나며, 이 점에서의 접선의 \(y\)절편이 \(0\,(=g(k))\)이 다.<br><br>
<b>경우 1) \((k,\,0)=(0,\,0)\)</b><br>
\(y=f(x)\)의 그래프가 원점 \((0,\,0)\)을 지나므로 원점에서의 접선의 \(y\)절편은 \(0\)임이 자명하다.<br>
<b>경우 2) \((k,\,0)\neq(0,\,0)\)</b><br>
\((k,\,0)\)에서의 접선의 \(y\)절편이 \(0\)이므로 접선은 \(x\)축과 같다. 따라서 \(y=f(x)\)는 \(x\)축에서 \((k,\,0)\)에 접하고, \(k\)는 \(f(x)=0\)의 중근이 된다.<br><br>
\(f(x)\)가 삼차함수이므로 중근은 많아야 하나이다. 조건을 만족하는 \(k\)가 \(2\)개이려면 경우 1)과 경우 2)가 모두 일어나야 한다. 따라서 \(f(x)\)는 \(x(x-a)^{2}\) 꼴이다.
<div class="row"><div style="flex-basis:0">{fig1}</div><div style="flex-basis:0">{fig2}</div></div>
\(y=f(x)\)가 \(x=-1\)에서 극솟값을 가지려면 개형은 왼쪽 그림과 같아야 한다.<br>
\(f'(x)=3x^{2}-4ax+a^{2}\)이고 \(f'(-1)=3+4a+a^{2}=0\)에서 개형 상 \(a\lt -1\)이므로 \(a=-3\)이고 \(f(x)=x(x+3)^{2}\)이다.<br>
\(g(-1)\)은 극솟점 \((-1,\,f(-1))\)에서의 접선의 \(y\)절편인데, 접선의 기울기가 \(0\)이므로 \(y\)절편은 \(f(-1)\)과 같다.
$$g(-1)=f(-1)=-1\times(-1+3)^{2}=-4$$`,
  solFigs: [
    {
      x: [-4.5, 1.2], y: [-5.5, 5.5], h: 500,
      curves: [{ f: x => x * (x + 3) * (x + 3) }],
      segs: [[-1,0,-1,-4,1]],
      pts: [[-1,-4]],
      tex: [[-3,0,'a',-50,-100], [-1,0,'-1',-50,-100]]
    },
    {
      x: [-1.2, 4.5], y: [-5.5, 5.5], h: 500,
      curves: [{ f: x => x * (x - 3) * (x - 3) }],
      tex: [[3,0,'a',-50,0]]
    }
  ]
},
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
따라서 적당한 양수 \(k\)가 있어 \(a=2k,\ b=c=3k\)이다.
{fig1}
그러면
$$\cos A=\frac{9k^{2}+9k^{2}-4k^{2}}{2\cdot 3k\cdot 3k}=\frac{7}{9}$$`,
  solFigs: [{
    noax: 1, eq: 1, x: [-3, 3], y: [-0.6, 3.4],
    segs: [[-1,0,1,0], [-1,0,0,2.828], [1,0,0,2.828]],
    tex: [[0,2.828,'\\mathrm{A}',-50,-100],
          [-1,0,'\\mathrm{B}',-100,0],
          [1,0,'\\mathrm{C}',0,0],
          [-0.5,1.414,'3k',-110,-50],
          [0.5,1.414,'3k',10,-50],
          [0,0,'2k',-50,10]]
  }]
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
