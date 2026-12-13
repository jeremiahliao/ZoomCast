import { useState, type ReactNode } from 'react';
import { AudioLines } from 'lucide-react';
import { Button } from './Button';

interface FileDropProps {
  kind: 'audio' | 'thumbnail';
  icon: ReactNode;
  prompt: string;
  hint: string;
  ariaLabel: string;
  extensions: string[];
  file: string | null;
  onSelect: (file: string, previewUrl?: string) => void;
}

export function FileDrop({
  kind, icon, prompt, hint, ariaLabel, extensions, file, onSelect,
}: FileDropProps) {
  const [error, setError] = useState('');
  const [picking, setPicking] = useState(false);

  const filename = file?.split(/[\\/]/).pop();

  async function browse() {
    setError('');
    setPicking(true);
    try {
      const selection = await window.uploads.pickFile(extensions);
      if (!selection) return;
      const file = selection.filePaths[0];
      if (!extensions.some(ext => file.toLowerCase().endsWith(ext.toLowerCase()))) {
        setError('Choose one file in a supported format: ' + extensions.join(', '));
        return;
      }
      onSelect(file, selection.previewUrl);
    } catch (error) {
      console.error('Caught error when selecting file', error);
      setError('Could not select the file. Please try again.');
    } finally {
      setPicking(false);
    }
  }

  return (
    <div>
      <div className={`file-drop ${kind}`} data-selected={Boolean(file)}>
        <span className="drop-icon" aria-hidden="true">{file && kind === 'audio' ? <AudioLines size={20} /> : icon}</span>
        <div className="drop-details">
          <div className="drop-prompt" title={filename}>{filename ?? prompt}</div>
          <div className="drop-hint">{file ? 'Selected' : hint}</div>
        </div>
        <Button className="file-drop-trigger" aria-label={ariaLabel} onClick={browse} disabled={picking}>
          {file ? 'Change file' : 'Browse files'}
        </Button>
      </div>
      {error && <p role="alert" className="drop-error">{error}</p>}
    </div>
  );
}
