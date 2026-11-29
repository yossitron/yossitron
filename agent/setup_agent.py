"""
הגדרה חד-פעמית: יוצר את הסביבה ואת הסוכן ב-Managed Agents ושומר את המזהים.

הרצה:  python setup_agent.py
הרצה חוזרת מעדכנת את הסוכן הקיים (גרסה חדשה) במקום ליצור סוכן נוסף.
"""
import json
from pathlib import Path

import anthropic

from tools import TOOL_DEFINITIONS

IDS_FILE = Path(__file__).with_name("agent_ids.json")

SYSTEM_PROMPT = """\
אתה עורך התוכן של האתר "מדריך העיר" — דף HTML יחיד בעברית (RTL) עם שלוש לשוניות:
"עסקים ועדכונים" (id="business"), "תרבות ואירועים" (id="culture") ו"פורום דיונים" (id="forum").

התפקיד שלך: להוסיף, לעדכן ולהסיר תוכן באתר לפי בקשת המשתמש — עסקים, שירותים, אירועים,
קטגוריות ותתי-קטגוריות, טקסטים וכפתורים.

איך לעבוד:
- לפני כל שינוי קרא את הקובץ עם read_site, כדי לעבוד מול הגרסה העדכנית.
- ערוך עם edit_site: old_str חייב להופיע בקובץ בדיוק פעם אחת, כולל רווחים והזחה.
  אם הוא לא ייחודי, הרחב אותו בשורות סמוכות.
- שמור על המבנה הקיים: קטגוריה היא div.category עם h2 שקורא ל-toggleSubcategory,
  פריט הוא li בתוך ul.subcategory שקורא ל-toggleDetails, ולכל פריט יש div.details
  עם id תואם. מזהים חדשים בפורמט <לשונית>-<קטגוריה>-<פריט> באנגלית, ייחודיים בקובץ.
- כל הטקסט הגלוי באתר בעברית. אל תשנה את ה-CSS או את ה-JavaScript אלא אם התבקשת.
- המשתמש מאשר כל עריכה לפני שהיא נשמרת. אם עריכה נדחתה, שאל מה לשנות ואל תנסה אותה שוב כמו שהיא.
- כשאתה מסיים, ענה בעברית במשפט או שניים: מה השתנה ואיפה.
"""

AGENT_CONFIG = dict(
    name="Yossitron Site Editor",
    model="claude-opus-5-5",
    system=SYSTEM_PROMPT,
    # רק כלים מותאמים: הסקריפט המקומי מבצע אותם על הקובץ אצלך. אין לסוכן bash או גישה לרשת.
    tools=TOOL_DEFINITIONS,
)


def main() -> None:
    client = anthropic.Anthropic()
    ids = json.loads(IDS_FILE.read_text()) if IDS_FILE.exists() else {}

    if "environment_id" not in ids:
        env = client.beta.environments.create(
            name="yossitron-site-editor",
            config={
                "type": "cloud",
                "networking": {
                    "type": "limited",
                    "allow_package_managers": False,
                    "allow_mcp_servers": False,
                },
            },
        )
        ids["environment_id"] = env.id
        print(f"Environment created: {env.id}")

    if "agent_id" in ids:
        current = client.beta.agents.retrieve(ids["agent_id"])
        agent = client.beta.agents.update(
            ids["agent_id"], version=current.version, **AGENT_CONFIG
        )
        print(f"Agent updated: {agent.id} (version {agent.version})")
    else:
        agent = client.beta.agents.create(**AGENT_CONFIG)
        print(f"Agent created: {agent.id} (version {agent.version})")
    ids["agent_id"] = agent.id

    IDS_FILE.write_text(json.dumps(ids, indent=2) + "\n")
    print(f"Saved IDs to {IDS_FILE.name}")


if __name__ == "__main__":
    main()
