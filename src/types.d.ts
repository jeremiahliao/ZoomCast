// Global type declarations shared across the app

interface User {
  name: string;
  email: string;
}

interface UploadFileSelection {
  filePaths: string[];
  previewUrl?: string;
}

interface Window {
  uploads: {
    pickFile: (extensions: string[]) => Promise<UploadFileSelection | null>;
  };
  auth: {
    signIn: () => Promise<User | null>;
    restoreSession: () => Promise<User | null>;
    signOut: () => Promise<void>;
  };
}
