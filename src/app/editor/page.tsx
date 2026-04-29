export default function EditorPage() {
  return (
    <div className="flex h-screen">
      <div className="w-1/2 border-r border-border p-6 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Editor</h2>
        <p className="text-muted-foreground">Form sections coming soon...</p>
      </div>
      <div className="w-1/2 p-6 overflow-y-auto bg-muted">
        <h2 className="text-xl font-semibold mb-4">Preview</h2>
        <p className="text-muted-foreground">Live preview coming soon...</p>
      </div>
    </div>
  );
}
