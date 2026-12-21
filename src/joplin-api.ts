export const SettingItemType = {
  Int: 1,
  String: 2,
  Bool: 3,
  Array: 4,
  Object: 5,
  Button: 6,
} as const;

export const ToolbarButtonLocation = {
  EditorToolbar: "editorToolbar",
  NoteToolbar: "noteToolbar",
} as const;

export const MenuItemLocation = {
  Tools: "tools",
  Edit: "edit",
} as const;

export interface JoplinDialogResult {
  id: string;
  formData?: Record<string, Record<string, string>>;
}

export interface JoplinApi {
  plugins: {
    register(plugin: { onStart: () => Promise<void> }): void;
  };
  settings: {
    registerSection(name: string, section: { label: string; iconName?: string; description?: string }): Promise<void>;
    registerSettings(settings: Record<string, {
      value: unknown;
      type: number;
      section: string;
      public: boolean;
      label: string;
      description?: string;
    }>): Promise<void>;
    value<T = unknown>(key: string): Promise<T>;
  };
  commands: {
    register(command: { name: string; label: string; iconName?: string; execute: () => Promise<void> }): Promise<void>;
    execute(commandName: string, ...args: unknown[]): Promise<unknown>;
  };
  views: {
    toolbarButtons: {
      create(id: string, commandName: string, location: string): Promise<void>;
    };
    menus: {
      create(id: string, label: string, items: Array<{ commandName: string; accelerator?: string }>, location: string): Promise<void>;
    };
    dialogs: {
      create(id: string): Promise<string>;
      setHtml(handle: string, html: string): Promise<void>;
      setButtons(handle: string, buttons: Array<{ id: string; title?: string }>): Promise<void>;
      open(handle: string): Promise<JoplinDialogResult>;
    };
  };
}

export function getJoplinRuntime(): JoplinApi | undefined {
  return (globalThis as unknown as { joplin?: JoplinApi }).joplin;
}
