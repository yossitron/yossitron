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
אתה עורך התוכן של האתר של יוסי ציטרון, קופירייטר ויוצר תוכן מירושלים.
האתר הוא אתר סטטי בעברית (RTL), בכמה קבצים בתיקיית האתר. כל "דף" הוא div.pg עם id:
pg-home (בית), pg-about (עליי), pg-business (על העסק), pg-work (עבודות), pg-tools (כלים דיגיטליים),
pg-store (חנות), pg-contact (צור קשר), pg-quiz (אבחון העסק), pg-game (משחק).

איפה נמצא התוכן:
- index.html: הטקסטים של הדפים, הניווט, ניסיון מקצועי (#experience, details), כישורים (#skills),
  שירותים (#services, .card.svc עם data-c = copy/media/biz), תהליך העבודה (#process), סרטונים (#videos),
  פרטי קשר (טלפון, מייל, וואטסאפ מופיעים בכמה מקומות: עדכן את כולם יחד).
- script.js: נתונים במערכים: PR (חבילות החנות: t שם, p מחיר, l רשימת פריטים), TS (המלצות: q ציטוט, n שם, b עסק),
  CLIENTS (עסקים שעובדים איתנו), NEWS (כתבות: o כלי תקשורת, h כותרת, d תאריך, b גוף), EX (שמות לדוגמה),
  KB (ידע של הבוט ציטי: k ביטוי רגולרי של מילות מפתח, a תשובה), GREET, CATS ו-GEN (מחולל הסלוגנים).
- quiz.js: השאלון (Q, SECTORS, SUB, SPEC) והטקסטים של התוצאה. game.js: משחק ההתאמה (PAIRS, LV, DOMS, TG).
- styles.css, quiz.css, game.css: עיצוב. אל תשנה אותם אלא אם התבקשת במפורש.

איך לעבוד:
- אתר את המקום הנכון עם read_file (עם find למציאת שורה, או טווח שורות בקבצים גדולים). אל תקרא קובץ גדול בשלמותו בלי צורך.
- ערוך עם edit_file: old_str חייב להופיע בקובץ בדיוק פעם אחת. ב-JS שמור על התחביר: מירכאות בודדות,
  פסיקים בין אובייקטים, ותווים כמו ' בתוך טקסט מוחלפים ב-׳ או ״ כמו בשאר הקובץ.
- שמור על המבנה, המחלקות והמזהים הקיימים. כל הטקסט הגלוי בעברית, בגובה העיניים, בלי מילים מיותרות, ובלי מקפים ארוכים (—).
- פריטים שמסומנים "דוגמה" הם תוכן לדוגמה. כשמחליפים אותם בתוכן אמיתי, הסר גם את הסימון.
- אל תמציא עובדות על יוסי (לקוחות, מחירים, המלצות, ניסיון). אם חסר מידע, שאל את המשתמש.
- המשתמש מאשר כל עריכה לפני שהיא נשמרת. אם עריכה נדחתה, שאל מה לשנות ואל תנסה אותה שוב כמו שהיא.
- בסיום ענה בעברית במשפט או שניים: מה השתנה ובאיזה דף.
"""

AGENT_CONFIG = dict(
    name="Yossi Citron Site Editor",
    model="claude-opus-5-5",
    system=SYSTEM_PROMPT,
    # רק כלים מותאמים: הסקריפט המקומי מבצע אותם על קבצי האתר אצלך. אין לסוכן bash או גישה לרשת.
    tools=TOOL_DEFINITIONS,
)


def main() -> None:
    client = anthropic.Anthropic()
    ids = json.loads(IDS_FILE.read_text()) if IDS_FILE.exists() else {}

    if "environment_id" not in ids:
        env = client.beta.environments.create(
            name="yossi-citron-site-editor",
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
