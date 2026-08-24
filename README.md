# Student Progress Screen - Udhi Technologies Assignment
**Frontend Developer Intern Submission**  
*Student:* Priya | *Subject:* Biology | *Exam Board:* AQA | *Exam Date:* 18 May 2027

---

### Two Questions for Your README

#### 1. Two design decisions you made, and why:
- **Visual Progress Overview without inventing fake metrics:** Rather than cluttering the screen with unsupported statistics (such as arbitrary study hours, streak targets, or invented category rankings), I structured a clean **Topic Mastery Overview** and an 8-card **Biology Topics Grid** that communicates Priya's exact position across the syllabus at a glance.
- **Sensible handling of unstarted units:** For *Homeostasis* and *Inheritance*, displaying a harsh "0%" progress bar creates anxiety and miscommunicates failure. Instead, these topics display a clean, distinct "Not started" visual status, preserving the underlying zero values while presenting a calm, encouraging progress interface.

#### 2. Which AI tools you used, and one thing the AI got wrong that you caught:
- **AI Tools Used:** Google Antigravity Agent & Gemini 3.7 Flash for UI layout structuring, Poppins typography hierarchy, and Tailwind CSS responsive composition.
- **Error Caught:** The AI initially attempted to generate extraneous features not present in the assignment (such as AI chat drawers, simulated practice hubs, exam countdown timers, and calculated statistics like "63% Average Mastery"). I caught this scope expansion and strictly pruned the interface back to the exact provided student and topic data, ensuring 100% adherence to the assignment specifications.

---

### Tech Stack
- **Framework:** React + TypeScript
- **Styling:** Tailwind CSS (Soft background, rounded cards, refined typography)
- **Font:** Poppins exclusively across all weights (400, 500, 600, 700)
- **Data Integrity:** 100% compliant with the provided assignment JSON schema and numbers.
