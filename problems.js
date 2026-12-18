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
{ date:'2026-12-18', type:'mc', points:4,
    source:'2026 수능 9월 모평 12번의 변형',
    q:String.raw`상수 \(a\ (a>1)\)과 양수 \(t\)에 대하여 곡선 \(y=a^{x}\)과 두 직선 \(x=t,\ x=2t\)가 만나는 점을 각각 A, B라 하고, 점 B에서 \(x\)축에 내린 수선의 발을 C라 하자. \(\overline{\mathrm{AB}}=\overline{\mathrm{AC}}\)이고 삼각형 ACB의 넓이가 10일 때, \(t\)의 값은?`,
    choices:[String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(7\)`],
    answer:3,
    solution:String.raw`A\((t,\,a^{t})\), B\((2t,\,a^{2t})\), C\((2t,\,0)\)이다.<br>
\(\overline{\mathrm{AB}}=\overline{\mathrm{AC}}\)이므로 점 A는 선분 BC의 수직이등분선 위에 있다. 따라서 A의 \(y\)좌표는 B의 \(y\)좌표의 절반이다.<br>
\(a^{2t}=2a^{t}\)에서 \(a^{t}>0\)이므로 \(a^{t}=2\), 즉 \(\overline{\mathrm{BC}}=a^{2t}=4\)이다.<br>
점 A에서 직선 BC까지의 거리는 \(2t-t=t\)이므로 삼각형 ACB의 넓이는
$$\frac{1}{2}\times 4\times t=2t=10$$
따라서 \(t=5\)이다.` }
];
