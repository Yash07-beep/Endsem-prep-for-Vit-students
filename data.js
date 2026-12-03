// ===== YOUR CONTENT LIVES IN THIS FILE =====
// To update the live site: open this file on GitHub, click the pencil icon, edit, then Commit.
// Videos: paste any YouTube link (watch link, youtu.be link, or a playlist link) in "url".
// Study material: upload PDFs to your repo (e.g. in a folder named notes) and put the path in "url".
// Leave "url" as "" to skip an entry. Keep every "id" unique and never change it later (progress is saved by id).

window.SITE = {
  title: "End-Sem Prep",
  examDate: "2026-12-20", // YYYY-MM-DD for the countdown, or "" to hide it. Change to your real date.
  subjects: [
    {
      id: "calc", name: "Calculus",
      topics: [
        { id: "calc-series", name: "Infinite series and convergence tests",
          videos: [ { title: "Example: add your video title here", url: "" } ],
          notes:  [ { title: "Example: Series cheat sheet", url: "" } ] },
        { id: "calc-partial", name: "Partial differentiation and Euler's theorem", videos: [], notes: [] },
        { id: "calc-apps", name: "Maxima, minima and Lagrange multipliers", videos: [], notes: [] }
      ]
    },
    {
      id: "robo", name: "Engineering Robotics",
      topics: [
        { id: "robo-anatomy", name: "Robot anatomy and joints", videos: [], notes: [] },
        { id: "robo-sensors", name: "Sensors and actuators", videos: [], notes: [] }
      ]
    }
  ],
  // answer = position of the correct option, starting from 0
  tests: [
    { id: "calc-t1", title: "Calculus quick test 1", subject: "calc", minutes: 10,
      questions: [
        { q: "The series sum of 1/n^p converges when", options: ["p < 1", "p > 1", "p = 1", "p ≤ 1"], answer: 1,
          explain: "The p-series test: it converges only for p > 1." },
        { q: "If u = x²y + y³, then ∂u/∂x equals", options: ["2xy", "x² + 3y²", "2xy + 3y²", "x²"], answer: 0,
          explain: "Treat y as a constant and differentiate x²y with respect to x." },
        { q: "The coefficient of x³ in the Maclaurin series of eˣ is", options: ["1/3", "1/6", "1/2", "1"], answer: 1,
          explain: "The general term is xⁿ/n!, so for n = 3 it is 1/3! = 1/6." },
        { q: "For a homogeneous function u of degree n, x·∂u/∂x + y·∂u/∂y equals", options: ["n·u", "u/n", "n", "(n − 1)·u"], answer: 0,
          explain: "This is Euler's theorem on homogeneous functions." },
        { q: "A necessary condition for f(x, y) to have a maximum or minimum at (a, b) is", options: ["fx = fy = 0 at (a, b)", "fxx = 0", "fxy = 0", "f(a, b) = 0"], answer: 0,
          explain: "Both first-order partial derivatives must vanish at an extreme point." }
      ] }
  ]
};
