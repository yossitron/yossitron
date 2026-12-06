"""הכלים שהסוכן יכול להפעיל. הם רצים מקומית, על קבצי האתר שבתיקייה site/."""
import difflib
import shutil
import time
from pathlib import Path

SITE_DIR = Path(__file__).resolve().parent.parent / "site"
BACKUP_DIR = Path(__file__).resolve().parent / "backups"
EDITABLE = {".html", ".js", ".css"}

TOOL_DEFINITIONS = [
    {
        "type": "custom",
        "name": "list_files",
        "description": "List the site's editable text files (HTML, JS, CSS) with their sizes.",
        "input_schema": {"type": "object", "properties": {}, "additionalProperties": False},
    },
    {
        "type": "custom",
        "name": "read_file",
        "description": (
            "Return the content of one site file, with line numbers. Large files can be read in parts "
            "with start_line/end_line. Use find to get only the lines that contain a text."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "File path relative to the site folder, e.g. script.js"},
                "start_line": {"type": "integer", "description": "First line to return (1-based)."},
                "end_line": {"type": "integer", "description": "Last line to return (inclusive)."},
                "find": {"type": "string", "description": "Return only lines containing this text."},
            },
            "required": ["path"],
            "additionalProperties": False,
        },
    },
    {
        "type": "custom",
        "name": "edit_file",
        "description": (
            "Replace one exact snippet in a site file with new text. old_str must appear in the file "
            "exactly once (whitespace included); widen it if needed. Empty new_str deletes. "
            "The user reviews and approves the change before it is saved."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "File path relative to the site folder."},
                "old_str": {"type": "string", "description": "Exact text currently in the file."},
                "new_str": {"type": "string", "description": "Replacement text."},
                "summary": {"type": "string", "description": "One short Hebrew sentence describing the change."},
            },
            "required": ["path", "old_str", "new_str", "summary"],
            "additionalProperties": False,
        },
    },
]


def _resolve(rel: str) -> Path:
    p = (SITE_DIR / rel).resolve()
    if SITE_DIR.resolve() not in p.parents or p.suffix not in EDITABLE or not p.is_file():
        raise ValueError(f"Not an editable site file: {rel}")
    return p


def list_files(_: dict) -> tuple[str, bool]:
    files = sorted(p for p in SITE_DIR.rglob("*") if p.is_file() and p.suffix in EDITABLE)
    return "\n".join(f"{p.relative_to(SITE_DIR)}  ({p.stat().st_size} bytes)" for p in files), False


def read_file(args: dict) -> tuple[str, bool]:
    lines = _resolve(args["path"]).read_text(encoding="utf-8").splitlines()
    start = max(1, args.get("start_line") or 1)
    end = min(len(lines), args.get("end_line") or len(lines))
    find = args.get("find")
    out = [
        f"{i}: {lines[i - 1]}"
        for i in range(start, end + 1)
        if not find or find in lines[i - 1]
    ]
    text = "\n".join(out) or "(no matching lines)"
    if len(text) > 60_000:
        text = text[:60_000] + "\n... (truncated: read a smaller range or use find)"
    return text, False


def edit_file(args: dict, confirm) -> tuple[str, bool]:
    path = _resolve(args["path"])
    old, new = args.get("old_str", ""), args.get("new_str", "")
    if not old:
        return "old_str is empty.", True
    text = path.read_text(encoding="utf-8")
    count = text.count(old)
    if count != 1:
        return f"old_str found {count} times in {args['path']}; it must match exactly once.", True

    updated = text.replace(old, new, 1)
    diff = "".join(
        difflib.unified_diff(
            text.splitlines(keepends=True), updated.splitlines(keepends=True),
            fromfile=f"{args['path']} (לפני)", tofile=f"{args['path']} (אחרי)", n=1,
        )
    )
    if not confirm(args.get("summary", ""), diff):
        return "The user rejected this edit. Ask them what to change instead.", True

    BACKUP_DIR.mkdir(exist_ok=True)
    stamp = time.strftime("%Y%m%d-%H%M%S")
    shutil.copy2(path, BACKUP_DIR / f"{path.name}.{stamp}")
    path.write_text(updated, encoding="utf-8")
    return "Edit saved.", False


def run_tool(name: str, args: dict, confirm) -> tuple[str, bool]:
    """Returns (result text, is_error)."""
    try:
        if name == "list_files":
            return list_files(args)
        if name == "read_file":
            return read_file(args)
        if name == "edit_file":
            return edit_file(args, confirm)
        return f"Unknown tool: {name}", True
    except Exception as e:  # report to the agent instead of crashing the session
        return f"{type(e).__name__}: {e}", True
