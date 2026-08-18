export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <span>ROBERT SANCHEZ <i>·</i> SENIOR SOFTWARE ENGINEER</span>
      <span>© {year} · REACT / TYPESCRIPT / THREE.JS</span>
    </footer>
  );
}
