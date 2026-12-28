# How to fill in the Baseline Log

Open the sheet: **[Lost and Found - Baseline Log](https://docs.google.com/spreadsheets/d/1EiPGz81Grs_c89jZveuHS0NRSAnZVdgDWcP_XAHFbO8/edit?usp=sharing)**

## Five rules

1. Type only in the **yellow cells** of the tab with **your name**.
2. Never type in a grey cell. It holds a formula, and typing deletes it. If it happens, press Ctrl+Z.
3. Enter your planned hours **before** you code, and never change them.
4. Record what really happened. Bad numbers are fine.
5. If the answer is none, type `0`. An empty cell means "not filled in yet".

## The tabs

| Tab | What to do |
| --- | --- |
| Start here | Read it |
| Sample | Look at the finished example. Its numbers are invented, so do not copy them |
| Your name | Fill in the yellow cells |
| Other members' names | Do not edit |
| Team results | Do not type. It adds everything up by itself |

## What to type

- **Dates:** `2026-12-29`
- **Hours:** a number only, such as `1.5`. Do not type `1h 30m` or `1:30`.
- **Counts:** a whole number, such as `6`
- **Yes/No and Requirement/Code:** choose from the list in the cell

To change minutes to hours, divide by 60:

| Minutes | 10 | 15 | 20 | 30 | 45 | 60 | 90 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Hours | 0.17 | 0.25 | 0.33 | 0.5 | 0.75 | 1 | 1.5 |

Count working time only, without breaks.

## Monday 28 December: requirements and plan

| Cell | Row | What to enter |
| --- | --- | --- |
| B6 | Start date | The day you started writing requirements |
| B7 | Finish date | The day your first draft was finished |
| B8 | Hours spent | Hours you spent writing them |
| B9 | Requirements written | How many separate requirements you wrote |
| B13 | ESTIMATE: planned hours | Your guess for the small coding task. It must be more than 0 |

Leave B10 empty for now.

## Tuesday 29 December: coding

| Cell | Row | What to enter |
| --- | --- | --- |
| B14 | Start date | The day you started coding |
| B15 | Finish date | The day the first version was finished. Leave it empty if it is not finished |
| B16 | ACTUAL: hours for the first version | Coding hours, without later fixes |
| B17 | Lines of code | Only lines you wrote. Do not count blank lines, comments, libraries, generated code or the starter project |
| B18 | Finished by 29 December? | `Yes` or `No` |

**Not finished on Tuesday?** Choose `No` in B18 and keep it as `No`, even if you finish on Wednesday. When the first version is done, enter its finish date, total hours and lines of code.

## Wednesday 30 December: partner's check

Your partner checks your work and sends you the problems. **You** enter them in **your own** tab. The problems you find in your partner's work go in your partner's tab, and your partner enters them.

| Cell | Row | What to enter |
| --- | --- | --- |
| B21 | Date my partner checked my requirements | The day of the check |
| B22 | Date my partner tested my code | The day of the test |
| B23 | Date my partner approved my code | The day your partner accepted it, after your fixes |
| B10 | Requirements changed after coding started | How many of your requirements changed. Enter `0` if none |

Then list the defects from row 41 down, **one row for each defect**:

| Column | What to enter | Example |
| --- | --- | --- |
| A | `Requirement` or `Code` | `Code` |
| B | Hours to fix it | `0.5` |
| C | What was the problem? | Form was sent with an empty message |

- **Requirement defect:** a requirement that is missing, unclear, conflicts with another, or cannot be tested.
- **Code defect:** the code fails, gives a wrong result, or does not do what the requirement says.
- Do not add fixing time to B8 or B16. It belongs only in this list.
- **No defects found?** Still enter the dates in B21 and B22, and leave the list empty. The sheet then shows 0.
- The list ends at row 60. Do not write below it, because those rows are not counted.

## Check your results

Rows 26 to 37 fill in by themselves. If a grey cell is still empty, a yellow cell it needs is empty:

| Empty result | Check these cells |
| --- | --- |
| Requirement defects found (B26), rework hours (B28) | B21 |
| Code defects found (B27), rework hours (B29) | B22 |
| Requirement defects per 10 requirements (B30) | B9, B21 |
| Requirement changes (B31) | B9, B10 |
| Requirements rework effort (B32) | B8, B21 |
| Requirements lead time (B33) | B7, B21 |
| Estimation error (B34) | B13, B16 |
| Code defects per 1,000 lines (B35) | B17, B22 |
| Coding rework effort (B36) | B16, B22 |
| Coding lead time (B37) | B14, B23 |

A plus estimation error means the work took longer than planned. A minus means it took less time.

## Thursday 31 December: Team results

Gelila and Mahlet check this tab before the report is submitted.

1. Look at **Members with data** in rows 28 to 36. Every row must say **6 of 6**.
2. If a row does not, find the member with an empty result and ask them to fill in their own tab.
3. Copy the numbers into the Baseline Report:

| Rows in Team results | Baseline Report |
| --- | --- |
| 5 to 12 | Section 4: requirements |
| 16 to 23 | Section 5: coding |
| 27 to 36 | Section 6: baseline results |
