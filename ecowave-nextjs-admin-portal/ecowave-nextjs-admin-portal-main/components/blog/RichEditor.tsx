'use client';
import React, { useRef, useState, useEffect } from 'react';
import {
    Bold, Italic, Underline, Strikethrough, ListIcon, ListOrdered,
    Heading1, Heading2, Heading3, AlignLeft, AlignCenter,
    AlignRight, Link as LinkIcon, Eraser, Quote, X
} from 'lucide-react';

interface RichEditorProps {
    label: string;
    color: string;
    title: string;
    onTitleChange: (value: string) => void;
    content: string;
    onContentChange: (value: string) => void;
}

export const RichEditor: React.FC<RichEditorProps> = ({ label, color, title, onTitleChange, content, onContentChange }) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [showLinkModal, setShowLinkModal] = useState(false);
    const [linkUrl, setLinkUrl] = useState('');
    const [linkText, setLinkText] = useState('');
    const [activeFormats, setActiveFormats] = useState({
        bold: false,
        italic: false,
        underline: false,
        strikethrough: false,
        unorderedList: false,
        orderedList: false,
        justifyLeft: false,
        justifyCenter: false,
        justifyRight: false,
    });

    useEffect(() => {
        if (editorRef.current && !isEditing) {
            editorRef.current.innerHTML = content;
        }
    }, [content, isEditing]);

    const checkActiveFormats = () => {
        setActiveFormats({
            bold: document.queryCommandState('bold'),
            italic: document.queryCommandState('italic'),
            underline: document.queryCommandState('underline'),
            strikethrough: document.queryCommandState('strikeThrough'),
            unorderedList: document.queryCommandState('insertUnorderedList'),
            orderedList: document.queryCommandState('insertOrderedList'),
            justifyLeft: document.queryCommandState('justifyLeft'),
            justifyCenter: document.queryCommandState('justifyCenter'),
            justifyRight: document.queryCommandState('justifyRight'),
        });
    };

    const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
        onContentChange(e.currentTarget.innerHTML);
        checkActiveFormats();
    };

    const handleSelection = () => {
        checkActiveFormats();
    };

    const handleToolClick = (command: string, value?: string) => {
        document.execCommand(command, false, value);
        if (editorRef.current) {
            editorRef.current.focus();
        }
        setTimeout(checkActiveFormats, 10);
    };

    const handleHeading = (level: string) => {
        document.execCommand('formatBlock', false, level);
        if (editorRef.current) {
            editorRef.current.focus();
        }
    };

    const openLinkModal = () => {
        const selection = window.getSelection();
        if (selection && selection.toString()) {
            setLinkText(selection.toString());
        }
        setShowLinkModal(true);
    };

    const handleInsertLink = () => {
        if (linkUrl.trim()) {
            let url = linkUrl.trim();
            if (!url.startsWith('http://') && !url.startsWith('https://')) {
                url = 'https://' + url;
            }

            if (linkText.trim()) {
                const linkHtml = `<a href="${url}" target="_blank" rel="noopener noreferrer" class="editor-link">${linkText}</a>&nbsp;`;
                document.execCommand('insertHTML', false, linkHtml);
            } else {
                document.execCommand('createLink', false, url);
                setTimeout(() => {
                    const selection = window.getSelection();
                    if (selection && selection.anchorNode) {
                        const parent = selection.anchorNode.parentElement;
                        if (parent && parent.tagName === 'A') {
                            parent.setAttribute('target', '_blank');
                            parent.setAttribute('rel', 'noopener noreferrer');
                            parent.classList.add('editor-link');
                        }
                    }
                }, 10);
            }
            setLinkUrl('');
            setLinkText('');
            setShowLinkModal(false);
            setTimeout(() => {
                if (editorRef.current) {
                    editorRef.current.focus();
                }
            }, 50);
        }
    };

    const handleClearFormatting = () => {
        document.execCommand('removeFormat', false, undefined);
        document.execCommand('formatBlock', false, 'p');
        if (editorRef.current) {
            editorRef.current.focus();
        }
    };

    return (
        <div className={`bg-gray-50 rounded-xl border-2 shadow-sm overflow-hidden ${color}`}>
            <div className="p-3 bg-white border-b">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-gray-700 uppercase tracking-wider">{label}</span>
                    <EditorTool 
                        icon={<Eraser size={14}/>} 
                        onClick={handleClearFormatting} 
                        title="Clear Formatting"
                    />
                </div>
                <div className="flex flex-wrap gap-1">
                    {/* Text Formatting */}
                    <div className="flex bg-gray-50 rounded-lg border p-1 gap-1">
                        <EditorTool 
                            icon={<Bold size={15}/>} 
                            onClick={() => handleToolClick('bold')} 
                            isActive={activeFormats.bold}
                            title="Bold (Ctrl+B)"
                        />
                        <EditorTool 
                            icon={<Italic size={15}/>} 
                            onClick={() => handleToolClick('italic')} 
                            isActive={activeFormats.italic}
                            title="Italic (Ctrl+I)"
                        />
                        <EditorTool 
                            icon={<Underline size={15}/>} 
                            onClick={() => handleToolClick('underline')} 
                            isActive={activeFormats.underline}
                            title="Underline (Ctrl+U)"
                        />
                        <EditorTool 
                            icon={<Strikethrough size={15}/>} 
                            onClick={() => handleToolClick('strikeThrough')} 
                            isActive={activeFormats.strikethrough}
                            title="Strikethrough"
                        />
                    </div>

                    {/* Headings */}
                    <div className="flex bg-gray-50 rounded-lg border p-1 gap-1">
                        <EditorTool 
                            icon={<Heading1 size={15}/>} 
                            onClick={() => handleHeading('h1')} 
                            title="Heading 1"
                        />
                        <EditorTool 
                            icon={<Heading2 size={15}/>} 
                            onClick={() => handleHeading('h2')} 
                            title="Heading 2"
                        />
                        <EditorTool 
                            icon={<Heading3 size={15}/>} 
                            onClick={() => handleHeading('h3')} 
                            title="Heading 3"
                        />
                    </div>

                    {/* Lists */}
                    <div className="flex bg-gray-50 rounded-lg border p-1 gap-1">
                        <EditorTool 
                            icon={<ListIcon size={15}/>} 
                            onClick={() => handleToolClick('insertUnorderedList')} 
                            isActive={activeFormats.unorderedList}
                            title="Bullet List"
                        />
                        <EditorTool 
                            icon={<ListOrdered size={15}/>} 
                            onClick={() => handleToolClick('insertOrderedList')} 
                            isActive={activeFormats.orderedList}
                            title="Numbered List"
                        />
                    </div>

                    {/* Alignment */}
                    <div className="flex bg-gray-50 rounded-lg border p-1 gap-1">
                        <EditorTool 
                            icon={<AlignLeft size={15}/>} 
                            onClick={() => handleToolClick('justifyLeft')} 
                            isActive={activeFormats.justifyLeft}
                            title="Align Left"
                        />
                        <EditorTool 
                            icon={<AlignCenter size={15}/>} 
                            onClick={() => handleToolClick('justifyCenter')} 
                            isActive={activeFormats.justifyCenter}
                            title="Align Center"
                        />
                        <EditorTool 
                            icon={<AlignRight size={15}/>} 
                            onClick={() => handleToolClick('justifyRight')} 
                            isActive={activeFormats.justifyRight}
                            title="Align Right"
                        />
                    </div>

                    {/* Advanced */}
                    <div className="flex bg-gray-50 rounded-lg border p-1 gap-1">
                        <EditorTool 
                            icon={<LinkIcon size={15}/>} 
                            onClick={openLinkModal} 
                            title="Insert Link"
                        />
                        <EditorTool 
                            icon={<Quote size={15}/>} 
                            onClick={() => handleToolClick('formatBlock', 'blockquote')} 
                            title="Block Quote"
                        />
                    </div>
                </div>
            </div>
            <div className="p-6">
                <input 
                    className="w-full text-xl font-bold outline-none border-b-2 border-gray-200 focus:border-[#3db246] pb-2 mb-4 placeholder-gray-400 bg-transparent" 
                    placeholder="Section Title..."
                    value={title}
                    onChange={(e) => onTitleChange(e.target.value)}
                />
                <div 
                    ref={editorRef}
                    contentEditable
                    onInput={handleInput}
                    onMouseUp={handleSelection}
                    onKeyUp={handleSelection}
                    onFocus={() => setIsEditing(true)}
                    onBlur={() => setIsEditing(false)}
                    onClick={(e) => {
                        const target = e.target as HTMLElement;
                        if (target.tagName === 'A') {
                            e.preventDefault();
                            const href = target.getAttribute('href');
                            if (href) {
                                window.open(href, '_blank', 'noopener,noreferrer');
                            }
                        }
                    }}
                    className="w-full min-h-[200px] outline-none leading-relaxed focus:bg-white p-3 rounded transition-colors border border-transparent focus:border-gray-200"
                    style={{ 
                        whiteSpace: 'pre-wrap',
                        color: '#374151'
                    }}
                    suppressContentEditableWarning
                    data-placeholder="Start typing your content here..."
                />
            </div>

            {/* Link Modal */}
            {showLinkModal && (
                <div className="fixed inset-0 bg-black/50 z-300 flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 border-2 border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <LinkIcon className="w-5 h-5 text-blue-600" />
                                <h3 className="text-lg font-bold text-gray-900">Insert Link</h3>
                            </div>
                            <button 
                                onClick={() => {
                                    setShowLinkModal(false);
                                    setLinkUrl('');
                                    setLinkText('');
                                }}
                                className="text-gray-400 hover:text-gray-600 transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Link Text
                                </label>
                                <input
                                    type="text"
                                    value={linkText}
                                    onChange={(e) => setLinkText(e.target.value)}
                                    placeholder="Enter link text (optional)"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3db246] focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    URL <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="url"
                                    value={linkUrl}
                                    onChange={(e) => setLinkUrl(e.target.value)}
                                    placeholder="https://example.com"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3db246] focus:border-transparent"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleInsertLink();
                                        }
                                    }}
                                />
                            </div>

                            {linkUrl.trim() && (
                                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                                    <p className="text-xs text-blue-600 font-medium">
                                        {linkText.trim() ? (
                                            <>
                                                <span className="font-semibold">&quot;{linkText}&quot;</span> will link to: {linkUrl}
                                            </>
                                        ) : (
                                            <>Link will be created for: {linkUrl}</>
                                        )}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => {
                                    setShowLinkModal(false);
                                    setLinkUrl('');
                                    setLinkText('');
                                }}
                                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleInsertLink}
                                disabled={!linkUrl.trim()}
                                className="flex-1 px-4 py-2 bg-[#3db246] text-white font-semibold rounded-lg hover:bg-green-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Insert Link
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

interface EditorToolProps {
    icon: React.ReactNode;
    onClick: () => void;
    isActive?: boolean;
    title?: string;
}

const EditorTool: React.FC<EditorToolProps> = ({ icon, onClick, isActive = false, title }) => {
    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        onClick();
    };

    return (
        <button 
            type="button"
            onMouseDown={handleClick}
            title={title}
            className={`p-1.5 rounded transition-all hover:scale-105 ${
                isActive 
                    ? 'bg-[#3db246] text-white shadow-md' 
                    : 'text-gray-600 hover:bg-gray-200 hover:shadow-sm'
            }`}
        >
            {icon}
        </button>
    );
};

