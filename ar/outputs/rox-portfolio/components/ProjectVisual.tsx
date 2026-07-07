export function ProjectVisual({ title, color }: { title: string; color: string }) {
  return (
    <div className={`project-visual bg-gradient-to-br ${color}`} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-core">
        <span>{title.slice(0, 2)}</span>
      </div>
      <div className="visual-panel visual-panel-a" />
      <div className="visual-panel visual-panel-b" />
      <div className="visual-panel visual-panel-c" />
    </div>
  );
}
