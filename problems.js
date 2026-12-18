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
  date: '2026-12-17',
  source: '예시 문제 (삭제하세요)',
  type: 'mc',
  points: 3,
  q: String.raw`다음 극한값은? [3점]
$$\lim_{x\to 0}\frac{e^{3x}-1}{x}$$`,
  choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`],
  answer: 3,
  solution: String.raw`\(t=3x\)로 놓으면 \(\dfrac{e^{3x}-1}{x}=3\cdot\dfrac{e^{t}-1}{t}\)이고,
\(x\to0\)일 때 \(\dfrac{e^{t}-1}{t}\to1\)이므로 구하는 값은 \(3\)이다. 정답은 ③.`
},
{
  date: '2026-12-18',
  source: '예시 문제 (삭제하세요)',
  type: 'short',
  points: 3,
  q: String.raw`그림과 같이 직선 \(y=2x+1\)과 \(x\)축, \(y\)축 및 직선 \(x=3\)으로 둘러싸인 부분의 넓이를 구하시오. [3점]
$$\int_{0}^{3}(2x+1)\,dx$$`,
  fig: {x:[-0.8,3.8],y:[-1,8],h:260,curves:[{f:x=>2*x+1}],shade:{f:x=>2*x+1,a:0,b:3},segs:[[3,0,3,7,1]],
        tex:[[3,0,'3',-50,0],[0,1,'1',-100,-50],[3.1,7,'y=2x+1',0,-50]]},
  answer: 12,
  solution: String.raw`$$\int_{0}^{3}(2x+1)\,dx=\Big[x^{2}+x\Big]_{0}^{3}=9+3=12$$
따라서 정답은 \(12\).`
}
];
