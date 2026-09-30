# מקטע השוואת מתחרים (Competitor Comparison Table Section)

מקטע זה הוסר מעמוד הבית (`index.html`) ומדפי האתר בהתאם לצורך, ונשמר כאן במלואו לצורך שחזור עתידי מהיר ופשוט.

---

## 1. מיקום השחזור ב-`index.html`
יש להדביק את מקטע ה-HTML הבא ישירות מעל מקטע ה-Demo (`<section class="demo-section" id="demo"...>`):

```html
    <!-- ================================================================
      6. ENHANCED COMPARISON TABLE (Maintor vs AnyMaint vs MaintainX)
    ================================================================ -->
    <section class="comparison-section" id="comparison" aria-label="טבלת השוואה מול מתחרים">
      <div class="container">
        <div class="section-header">
          <span class="badge badge-primary">השוואה תחרותית ישירה</span>
          <h2 class="section-title">איך אנחנו מול המובילים בשוק?</h2>
          <p class="section-subtitle">
            השוואה שקופה ומקצועית מול המערכות המוכרות. ראו מדוע מפעלי תעשייה בישראל בוחרים במיינטור.
          </p>
        </div>

        <div class="comparison-table-wrap">
          <table class="comp-table">
            <thead>
              <tr>
                <th class="col-feature">מאפיין / יכולת מפתח</th>
                <th class="col-maintor">
                  <strong>Maintor.systems</strong> ⭐️
                  <div style="font-size: 11px; font-weight: normal; color: var(--primary); margin-top: 4px;">בחירת
                    המפעלים התעשייתיים</div>
                </th>
                <th class="col-comp">AnyMaint</th>
                <th class="col-comp">MaintainX</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="comp-feature-name">התראות תקלות בזמן אמת</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ וואטסאפ מובנה (WhatsApp API)</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">התראות מיידיות ישירות לטלפון
                    הטכנאי ללא תלות באפליקציה פתוחה</div>
                </td>
                <td>
                  <span class="val-no">✗ אימייל ו-SMS בלבד</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">זמני פתיחה איטיים והודעות
                    שנבלעות</div>
                </td>
                <td>
                  <span class="val-no">✗ התראות באפליקציה בלבד</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">מחייב את כל הטכנאים והקבלנים
                    להתקין ולהישאר מחוברים</div>
                </td>
              </tr>

              <tr>
                <td class="comp-feature-name">שיתוף קבלנים וספקי שירות</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ חיבור חשבון-לחשבון מובנה</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">הזמנת חברות קבלן לאתרים
                    מוגדרים ללא עלות רישיון נוספת</div>
                </td>
                <td>
                  <span class="val-partial">◐ מוגבל לפורטלי אורחים</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">שיוך מוגבל או דרישה לחשבונות
                    באותו דומיין</div>
                </td>
                <td>
                  <span class="val-no">✗ תשלום מלא לכל רישיון</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">דרישה לרכישת מושבי משתמש
                    יקרים עבור כל קבלן שטח</div>
                </td>
              </tr>

              <tr>
                <td class="comp-feature-name">מודל תמחור ורישוי</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ מותאם למפעל (Sales-Led)</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">תמחור הוגן ומותאם לקווי ייצור
                    ללא קנסות על ריבוי משתמשי שטח</div>
                </td>
                <td>
                  <span class="val-partial">◐ מודל רישוי קשיח</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">תמחור המבוסס על חבילות
                    משתמשים</div>
                </td>
                <td>
                  <span class="val-no">✗ תמחור לפי מושב (Seat-based)</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">מתייקר דרסטית ככל שמוסיפים
                    טכנאי שטח, מנהלים וקבלנים</div>
                </td>
              </tr>

              <tr>
                <td class="comp-feature-name">התאמה מלאה לעברית ולרצפת הייצור בישראל</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ RTL ועברית טבעית כשפת מקור</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">פיתוח ותמיכה ייעודיים לתעשייה
                    המקומית ולתנאי השטח</div>
                </td>
                <td>
                  <span class="val-yes">✓ מערכת מקומית בעברית</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">תמיכה בעברית ברמה טובה</div>
                </td>
                <td>
                  <span class="val-no">✗ אנגלית כשפת מקור</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">תרגום חלקי ומסורבל, ממשק RTL
                    בעייתי ברצפת הייצור</div>
                </td>
              </tr>

              <tr>
                <td class="comp-feature-name">ממשק טכנאי שטח</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ אפליקציה ייעודית ממוקדת ביצוע</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">אפס צורך בהדרכות, כפתורי ענק,
                    העלאת צילומים מהירה</div>
                </td>
                <td>
                  <span class="val-partial">◐ אתר רספונסיבי סטנדרטי</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">עומס מידע וקושי בתפעול בתנאי
                    שטח תעשייתיים</div>
                </td>
                <td>
                  <span class="val-partial">◐ עמוסה ומחייבת הטמעה</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">תכונות רבות אך עקומת למידה
                    גבוהה לטכנאים</div>
                </td>
              </tr>

              <tr>
                <td class="comp-feature-name">מעקב זמני השבתה (Downtime & OEE)</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ אוטומטי ומדויק ברמת הדקה</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">מדידה מרגע התקלה ועד פתיחת
                    הקו + שעות עבודה מרובות טכנאים</div>
                </td>
                <td>
                  <span class="val-partial">◐ דורש הזנה ידנית</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">מעקב מוגבל או תלוי בסגירה
                    מאוחרת</div>
                </td>
                <td>
                  <span class="val-partial">◐ דוחות בסיסיים</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">חישוב שעות השבתה מורכב
                    להגדרה</div>
                </td>
              </tr>

              <tr>
                <td class="comp-feature-name">דוחות הנהלה וישיבות אחזקה</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ ייצוא אוטומטי למצגת PowerPoint (PPTX)</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">שקפים מעוצבים עם גרפים
                    ואינדיקטורים להנהלה ב-1 קליק</div>
                </td>
                <td>
                  <span class="val-no">✗ קובצי PDF / Excel בלבד</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">דורש עבודת הכנה ידנית לקראת
                    ישיבות</div>
                </td>
                <td>
                  <span class="val-no">✗ דוחות PDF ו-CSV מובנים</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">ללא ייצוא מצגות מנהלים
                    אוטומטי</div>
                </td>
              </tr>

              <tr>
                <td class="comp-feature-name">זמן עלייה לאוויר והטמעה במפעל</td>
                <td class="col-maintor">
                  <span class="val-yes">✓ ימים ספורים (ייבוא Excel מהיר)</span>
                  <div style="font-size: 12px; color: var(--coal-muted); margin-top: 4px;">טעינת רשימות מכונות וחלפים
                    והתחלת עבודה מיידית</div>
                </td>
                <td>
                  <span class="val-partial">◐ שבועות בודדים</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">תהליך הטמעה בינוני</div>
                </td>
                <td>
                  <span class="val-no">✗ מספר חודשים</span>
                  <div style="font-size: 12px; color: var(--coal-subtle); margin-top: 4px;">תהליך Onboarding ממושך
                    וארגוני</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
```

---

## 2. קישורי הניווט (Navigation Links)

### ב-`index.html`:
* **תפריט ראשי (Desktop Nav):**
  ```html
  <li><a href="#comparison" class="nav-link">השוואה מול מתחרים</a></li>
  ```
* **תפריט מובייל (Mobile Drawer):**
  ```html
  <a href="#comparison" class="nav-link">השוואה מול מתחרים</a>
  ```
* **פוטר (Footer Quick Links):**
  ```html
  <a href="#comparison" class="footer-link">השוואה מול מתחרים</a>
  ```

### בדפי משנה (`features.html` ו-`industries.html`):
* **תפריט ראשי:**
  ```html
  <li><a href="index.html#comparison" class="nav-link" data-i18n="nav-compare">השוואה</a></li>
  ```
* **פוטר:**
  ```html
  <a href="index.html#comparison" class="footer-link" data-i18n="nav-compare">Compare</a>
  ```

---

## 3. הערות עיצוב ותרגום
* סגנונות ה-CSS עבור המקטע נשמרים כסדרם בקובץ `css/styles.css` (מחלקות `.comparison-section`, `.comp-table` וכו').
* מפתחות התרגום שמורים בקובץ `js/translations.js`.
