'use client';

import { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Bold, Italic, List, ListOrdered, Heading2, Heading3, Undo2, Redo2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const ToolButton = ({ active, onClick, label, children, disabled }) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    disabled={disabled}
    onMouseDown={(e) => e.preventDefault()}
    onClick={onClick}
    className={cn(
      'p-1.5 rounded text-gray-600 hover:bg-gray-100 disabled:opacity-40',
      active && 'bg-blue-50 text-blue-700'
    )}
  >
    {children}
  </button>
);

export default function RichTextEditor({ value, onChange, placeholder, invalid }) {
  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: { levels: [2, 3] } })],
    content: value || '',
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          'dm-rich-text min-h-[220px] max-h-[480px] overflow-y-auto px-3 py-2 text-sm text-gray-900 focus:outline-none',
        'data-placeholder': placeholder || '',
      },
    },
    onUpdate: ({ editor: ed }) => onChange?.(ed.isEmpty ? '' : ed.getHTML()),
  });

  // Sync when the value is loaded asynchronously (edit mode)
  useEffect(() => {
    if (editor && value !== undefined && value !== (editor.isEmpty ? '' : editor.getHTML())) {
      editor.commands.setContent(value || '', false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, editor]);

  if (!editor) return <div className="h-[260px] rounded-lg border border-gray-200 bg-gray-50 animate-pulse" />;

  return (
    <div
      className={cn(
        'rounded-lg border bg-white focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500',
        invalid ? 'border-red-400' : 'border-gray-200'
      )}
    >
      <div className="flex flex-wrap items-center gap-0.5 border-b border-gray-100 p-1">
        <ToolButton label="Bold" active={editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()}>
          <Bold size={16} />
        </ToolButton>
        <ToolButton label="Italic" active={editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Italic size={16} />
        </ToolButton>
        <ToolButton label="Heading" active={editor.isActive('heading', { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
          <Heading2 size={16} />
        </ToolButton>
        <ToolButton label="Sub heading" active={editor.isActive('heading', { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
          <Heading3 size={16} />
        </ToolButton>
        <ToolButton label="Bullet list" active={editor.isActive('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <List size={16} />
        </ToolButton>
        <ToolButton label="Numbered list" active={editor.isActive('orderedList')} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          <ListOrdered size={16} />
        </ToolButton>
        <span className="mx-1 h-4 w-px bg-gray-200" />
        <ToolButton label="Undo" disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()}>
          <Undo2 size={16} />
        </ToolButton>
        <ToolButton label="Redo" disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()}>
          <Redo2 size={16} />
        </ToolButton>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
