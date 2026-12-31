'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Youtube from '@tiptap/extension-youtube';
import Placeholder from '@tiptap/extension-placeholder';
import {
  FiBold,
  FiItalic,
  FiList,
  FiLink,
  FiImage,
  FiCode,
  FiRotateCcw,
  FiRotateCw,
  FiYoutube,
} from 'react-icons/fi';

interface TiptapEditorProps {
  value: string;
  onChange: (html: string) => void;
}

export function TiptapEditor({ value, onChange }: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false }),
      Image.configure({ inline: false }),
      Youtube.configure({ width: 640, height: 360 }),
      Placeholder.configure({ placeholder: 'Write your article content here...' }),
    ],
    content: value,
    immediatelyRender: false,
    onUpdate: ({ editor: current }) => {
      onChange(current.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          'prose prose-invert max-w-none min-h-[260px] px-4 py-3 text-sm text-white focus:outline-none',
      },
    },
  });

  if (!editor) return null;

  const addLink = () => {
    const url = window.prompt('Enter link URL:');
    if (url) editor.chain().focus().setLink({ href: url }).run();
  };

  const addImage = () => {
    const url = window.prompt('Enter Cloudinary or image URL:');
    if (url) editor.chain().focus().setImage({ src: url }).run();
  };

  const addYoutube = () => {
    const url = window.prompt('Enter YouTube video URL:');
    if (url) editor.commands.setYoutubeVideo({ src: url });
  };

  const btnClass = (active = false) =>
    `inline-flex h-8 w-8 items-center justify-center rounded-lg border text-xs transition ${
      active
        ? 'border-[#00D6A0] bg-[#003F35] text-[#00D6A0]'
        : 'border-white/10 bg-[#020807] text-[#A5B8B1] hover:border-[#00D6A0]/40 hover:text-white'
    }`;

  return (
    <div className="overflow-hidden rounded-xl border border-[#00D6A0]/25 bg-[#020807]">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-[#041512]/80 p-2">
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btnClass(editor.isActive('bold'))} title="Bold">
          <FiBold />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={btnClass(editor.isActive('italic'))} title="Italic">
          <FiItalic />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btnClass(editor.isActive('heading', { level: 2 }))} title="Heading 2">
          H2
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={btnClass(editor.isActive('heading', { level: 3 }))} title="Heading 3">
          H3
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btnClass(editor.isActive('bulletList'))} title="Bullet List">
          <FiList />
        </button>
        <button type="button" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={btnClass(editor.isActive('codeBlock'))} title="Code Block">
          <FiCode />
        </button>
        <button type="button" onClick={addLink} className={btnClass(editor.isActive('link'))} title="Insert Link">
          <FiLink />
        </button>
        <button type="button" onClick={addImage} className={btnClass()} title="Insert Image">
          <FiImage />
        </button>
        <button type="button" onClick={addYoutube} className={btnClass()} title="Embed YouTube">
          <FiYoutube />
        </button>
        <div className="mx-1 h-5 w-px bg-white/10" />
        <button type="button" onClick={() => editor.chain().focus().undo().run()} className={btnClass()} title="Undo">
          <FiRotateCcw />
        </button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} className={btnClass()} title="Redo">
          <FiRotateCw />
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
