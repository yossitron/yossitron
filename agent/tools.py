"""הכלים שהסוכן יכול להפעיל. הם רצים מקומית, על קובץ האתר שאצלך."""
import difflib
import shutil
import time
from pathlib import Path

SITE_FILE = Path(__file__).resolve().parent.parent / "Yossitron"
BACKUP_DIR = Path(__file__).resolve().parent / "backups"

TOOL_DEFINITIONS = [
    {
        "type": "custom",
        "name": "read_site",
        "description": "Return the full current HTML of the city-guide site. Call before every edit.",
        "input_schema": {"type": "object", "properties": {}, "additionalProperties": False},
    },
    {
        "type": "custom",
        "name": "edit_site",
        "description": (
            "Replace one exact snippet of the site's HTML with new text. old_str must appear in the "
            "file exactly once (whitespace included); widen it with neighbouring lines if needed. "
            "Pass an empty new_str to delete. The user reviews and approves the change before it is saved."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "old_str": {"type": "string", "description": "Exact text currently in the file."},
                "new_str": {"type": "string", "description": "Replacement text."},
                "summary": {"type": "string", "description": "One short Hebrew sentence describing the change."},
            },
            "required": ["old_str", "new_str", "summary"],
            "additionalProperties": False,
        },
    },
]


def read_site(_: dict) -> tuple[str, bool]:
    return SITE_FILE.read_text(encoding="utf-8"), False


def edit_site(args: dict, confirm) -> tuple[str, bool]:
    old, new = args.get("old_str", ""), args.get("new_str", "")
    if not old:
        return "old_str is empty.", True
    html = SITE_FILE.read_text(encoding="utf-8")
    count = html.count(old)
    if count != 1:
        return f"old_str found {count} times; it must match exactly once. Re-read the file and widen it.", True

    updated = html.replace(old, new, 1)
    diff = "".join(
        difflib.unified_diff(
            html.splitlines(keepends=True), updated.splitlines(keepends=True),
            fromfile="Yossitron (לפני)", tofile="Yossitron (אחרי)", n=2,
        )
    )
    if not confirm(args.get("summary", ""), diff):
        return "The user rejected this edit. Ask them what to change instead.", True

    BACKUP_DIR.mkdir(exist_ok=True)
    shutil.copy2(SITE_FILE, BACKUP_DIR / f"Yossitron.{time.strftime('%Y%m%d-%H%M%S')}.html")
    SITE_FILE.write_text(updated, encoding="utf-8")
    return "Edit saved.", False


def run_tool(name: str, args: dict, confirm) -> tuple[str, bool]:
    """Returns (result text, is_error)."""
    try:
        if name == "read_site":
            return read_site(args)
        if name == "edit_site":
            return edit_site(args, confirm)
        return f"Unknown tool: {name}", True
    except Exception as e:  # report to the agent instead of crashing the session
        return f"{type(e).__name__}: {e}", True
