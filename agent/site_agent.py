"""
סוכן לניהול התוכן של האתר של יוסי ציטרון (התיקייה site/).

הרצה:  python site_agent.py
כתוב בקשה (למשל "הוסף לחנות חבילה של כתיבת שם לעסק ב-350 ש״ח"), הסוכן יציע עריכות,
ואתה מאשר כל אחת לפני שהיא נשמרת. "יציאה" או Ctrl+C לסיום.
"""
import json
import sys
from pathlib import Path

import anthropic

from tools import run_tool

IDS_FILE = Path(__file__).with_name("agent_ids.json")
EXIT_WORDS = {"יציאה", "exit", "quit", "q"}


def confirm_edit(summary: str, diff: str) -> bool:
    print(f"\n\n✏️  עריכה מוצעת: {summary}\n{diff}")
    return input("לשמור את השינוי? [כ/ל] (y/n): ").strip().lower() in {"כ", "כן", "y", "yes"}


def run_turn(client: anthropic.Anthropic, session_id: str, text: str) -> None:
    """Send one user message and handle events until the agent is done with it."""
    # Stream first, then send, so no early event is missed.
    with client.beta.sessions.events.stream(session_id=session_id) as stream:
        client.beta.sessions.events.send(
            session_id=session_id,
            events=[{"type": "user.message", "content": [{"type": "text", "text": text}]}],
        )
        for event in stream:
            if event.type == "agent.message":
                for block in event.content:
                    if block.type == "text":
                        print(block.text, end="", flush=True)
            elif event.type == "agent.custom_tool_use":
                result, is_error = run_tool(event.name, event.input or {}, confirm_edit)
                if event.name in ("read_file", "list_files"):
                    print(f"\n📖 (הסוכן קורא: {(event.input or {}).get('path', 'רשימת קבצים')})", flush=True)
                client.beta.sessions.events.send(
                    session_id=session_id,
                    events=[{
                        "type": "user.custom_tool_result",
                        "custom_tool_use_id": event.id,
                        "content": [{"type": "text", "text": result}],
                        "is_error": is_error,
                    }],
                )
            elif event.type == "session.error":
                print(f"\n⚠️  שגיאה בסשן: {event}", file=sys.stderr)
            elif event.type == "session.status_idle":
                if event.stop_reason.type != "requires_action":
                    print()
                    return
            elif event.type == "session.status_terminated":
                print("\nהסשן הסתיים.")
                return


def main() -> None:
    if not IDS_FILE.exists():
        sys.exit("לא נמצא agent_ids.json. הרץ קודם: python setup_agent.py")
    ids = json.loads(IDS_FILE.read_text())

    client = anthropic.Anthropic()
    session = client.beta.sessions.create(
        agent=ids["agent_id"],
        environment_id=ids["environment_id"],
        title="Yossi Citron site editing",
    )
    print(f"סשן נפתח: {session.id}")
    print(f"מעקב: https://platform.claude.com/workspaces/default/sessions/{session.id}")
    print('מה לשנות באתר? ("יציאה" לסיום)\n')

    try:
        while True:
            text = input("> ").strip()
            if not text:
                continue
            if text.lower() in EXIT_WORDS:
                break
            run_turn(client, session.id, text)
    except (KeyboardInterrupt, EOFError):
        print()


if __name__ == "__main__":
    main()
