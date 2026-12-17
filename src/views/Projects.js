const projects = [
  {
    title: 'Two Box Rotation',
    url: 'https://two-box-rotation-33cv.vercel.app/',
    description: '2つのボックスが回転するアニメーション。GSAPを使った滑らかな動きが特徴です。',
  },
  {
    title: 'Three Text 12',
    url: 'https://three-text-12-cg8t.vercel.app/',
    description: 'Three.js を使った3Dテキストのアニメーション。インタラクティブな視覚効果が魅力！',
  },
  {
    title: 'Three.js Journey One',
    url: 'https://three-js-journey-one-lovat.vercel.app/',
    description: 'Three.js Journey の学習成果をまとめた作品。カメラ操作やライティングが光る！',
  },
];

export default function Projects() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>My Animation Projects</h1>
      <p>先週 Vercel にデプロイしたアニメーション作品を紹介します。</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {projects.map((project, index) => (
          <li key={index} style={{ marginBottom: '2rem' }}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              {project.url}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
