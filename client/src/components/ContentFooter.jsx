export default function ContentFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="content-footer">
      <p>
        Built by Darshan RB with React, Express &amp; MongoDB. © {year}.
      </p>
    </footer>
  );
}
