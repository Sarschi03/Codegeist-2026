import { useRef, useState } from "react";
import {
  PanelLeftOpen,
  PanelLeftClose,
  Command,
  Copy,
  FolderOpen,
  LayoutGrid,
  Pencil,
  Plus,
  Search,
  Settings2,
  Star,
  Trash2,
} from "lucide-react";
import { IconButton } from "../components/IconButton";
import { Modal } from "../components/Modal";
import {
  templateNames,
  type Template,
  type WorkspaceSummary,
} from "../shared/model";
export type EditAction = "favorite" | "rename" | "duplicate" | "delete";
interface Props {
  boards: WorkspaceSummary[];

  open: (id: string) => void;
  create: (name: string, template: Template) => Promise<void>;
  edit: (id: string, action: EditAction, name?: string) => Promise<void>;
  settings: () => void;
  importFile: (file: File) => Promise<void>;
  command: () => void;
}
export function WorkspacePage({
  boards,

  open,
  create,
  edit,
  settings,
  importFile,
  command,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState<{
    action: "create" | "rename" | "delete";
    board?: WorkspaceSummary;
  } | null>(null);
  const [name, setName] = useState("");
  const [template, setTemplate] = useState<Template>("Blank canvas");
  const [working, setWorking] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const begin = (next: Template = "Blank canvas") => {
    setName("");
    setTemplate(next);
    setDialog({ action: "create" });
  };
  const shown = boards.filter((board) =>
    (board.name + " " + board.description)
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <label className="search-input">
          <Search size={16} />
          <input
            type="search"
            aria-label="Search workspaces"
            placeholder="Search workspaces"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <IconButton label="New workspace" onClick={() => begin()}>
          <Plus size={22} />
        </IconButton>
      </header>
      <aside
        aria-label="Board tools"
        className={"dashboard-sidebar" + (expanded ? " expanded" : "")}
      >
        <button
          aria-expanded={expanded}
          aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
          title={expanded ? "Collapse sidebar" : "Expand sidebar"}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <PanelLeftClose size={18} />
          ) : (
            <PanelLeftOpen size={18} />
          )}{" "}
          {expanded && "Collapse"}
        </button>
        {[
          {
            label: "All boards",
            Icon: LayoutGrid,
            action: () => {
              setSearch("");
              window.scrollTo(0, 0);
            },
          },
          {
            label: "Import workspace",
            Icon: FolderOpen,
            action: () => input.current?.click(),
          },
          { label: "Commands", Icon: Command, action: command },
          { label: "Settings", Icon: Settings2, action: settings },
        ].map(({ label, Icon, action }) => (
          <button
            key={label}
            aria-label={label}
            title={label}
            onClick={() => {
              action();
              setExpanded(false);
            }}
          >
            <Icon size={18} />
            {expanded && label}
          </button>
        ))}
        <input
          type="file"
          ref={input}
          accept=".json,.excalidraw"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void importFile(file);
            event.target.value = "";
          }}
        />
      </aside>
      <main className="dashboard-content">
        <div className="boards" aria-label="Boards">
          {shown.map((board) => {
            return (
              <article className="board-card" key={board.id}>
                <button
                  className="workspace-open"
                  onClick={() => open(board.id)}
                  aria-label={"Open " + board.name}
                >
                  <strong>{board.name}</strong>
                  <span>
                    {new Date(board.updatedAt).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    · {board.template}
                  </span>
                </button>
                <div className="board-actions">
                  <IconButton
                    label={board.favorite ? "Remove favorite" : "Favorite"}
                    className={board.favorite ? "selected" : ""}
                    onClick={() => void edit(board.id, "favorite")}
                  >
                    <Star
                      size={15}
                      fill={board.favorite ? "currentColor" : "none"}
                    />
                  </IconButton>
                  <IconButton
                    label="Rename"
                    onClick={() => {
                      setName(board.name);
                      setDialog({ action: "rename", board });
                    }}
                  >
                    <Pencil size={15} />
                  </IconButton>
                  <IconButton
                    label="Duplicate"
                    onClick={() => void edit(board.id, "duplicate")}
                  >
                    <Copy size={15} />
                  </IconButton>
                  <IconButton
                    label="Delete"
                    onClick={() => setDialog({ action: "delete", board })}
                  >
                    <Trash2 size={15} />
                  </IconButton>
                </div>
              </article>
            );
          })}
          {!shown.length && search && (
            <p className="empty" role="status">
              No workspaces match your search.
            </p>
          )}
        </div>
      </main>
      {dialog && (
        <Modal
          title={
            dialog.action === "create"
              ? "New workspace"
              : dialog.action === "rename"
                ? "Rename workspace"
                : "Delete workspace"
          }
          onClose={() => {
            if (!working) setDialog(null);
          }}
        >
          <form
            className="form"
            onSubmit={async (event) => {
              event.preventDefault();
              setWorking(true);
              try {
                if (dialog.action === "create")
                  await create(name.trim(), template);
                else if (dialog.board)
                  await edit(dialog.board.id, dialog.action, name.trim());
                setDialog(null);
              } catch {
                /* App displays the error. */
              } finally {
                setWorking(false);
              }
            }}
          >
            {dialog.action === "delete" ? (
              <p>
                Permanently delete <strong>{dialog.board?.name}</strong> and its
                canvas?
              </p>
            ) : (
              <label>
                Workspace name
                <input
                  autoFocus
                  required
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={
                    template === "Blank canvas"
                      ? "Untitled workspace"
                      : template
                  }
                />
              </label>
            )}
            {dialog.action === "create" && (
              <label>
                Template
                <select
                  value={template}
                  onChange={(event) =>
                    setTemplate(event.target.value as Template)
                  }
                >
                  {templateNames.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
            )}
            <footer>
              <button
                type="button"
                className="button"
                onClick={() => setDialog(null)}
                disabled={working}
              >
                Cancel
              </button>
              <button
                className={
                  "button " +
                  (dialog.action === "delete" ? "danger" : "primary")
                }
                disabled={
                  working || (dialog.action !== "delete" && !name.trim())
                }
              >
                {dialog.action === "delete"
                  ? "Delete workspace"
                  : "Save workspace"}
              </button>
            </footer>
          </form>
        </Modal>
      )}
    </div>
  );
}
