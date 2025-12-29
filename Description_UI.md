# UI Description - Wallet App

## 🎯 **Header Navigation Bar**

The header bar is a **persistent navigation element** that stays fixed at the top of the page as you scroll.

### **Visual Appearance:**
- **White background** with a subtle shadow underneath
- **Sticky positioning** - remains visible at the top when scrolling through content
- **Two-column layout**: Logo on the left, navigation menu on the right
- **Responsive design** that adapts to mobile screens

### **Components:**

#### **Left Side: App Logo**
- **"💳 Personal Wallet Manager"** - Brand name with credit card emoji
- **Large, bold text** (1.5rem font size)
- Acts as visual identity for the app

#### **Right Side: Navigation Menu**
Two navigation links arranged horizontally:

1. **"Transactions" link**
   - Links to the home page (/)
   - Shows transaction management interface
   
2. **"Analytics" link** 
   - Links to the analytics page (/analytics)
   - Shows charts and financial insights

### **Navigation States:**

**Active State** (current page):
- Link text changes to **blue color** (primary color)
- **Light blue background** highlight appears behind the link
- Clearly indicates which page you're currently viewing

**Hover State**:
- Background changes to light gray
- Text darkens slightly
- Provides visual feedback on interaction

**Inactive State**:
- Gray text color
- No background
- Still clickable to navigate

### **Behavior:**
- **Persistent across both pages** - header never changes or disappears
- **Single-page navigation** - clicking links changes content below without full page reload
- The active link indicator automatically updates based on current URL
- Mobile responsive - text and spacing adjust for smaller screens

---

## 📱 **Transactions Page**

The Transactions page is where users manage their financial transactions (income and expenses).

### **Layout & Visual Appearance:**
- **Header area** with the page title "Transactions" and a prominent **"+ Add Transaction"** button
- When adding/editing, a **form card** appears at the top with a white background
- Below the form, all transactions are displayed in a **scrollable list**

### **Transaction Form (when adding/editing):**
The form contains 5 input fields arranged vertically:
1. **Type dropdown**: Choose between "Income" or "Expense"
2. **Amount field**: Number input for the transaction amount (e.g., "0.00")
3. **Category dropdown**: Context-aware - shows different categories based on type:
   - **Income categories**: Salary, Freelance, Investment, Other
   - **Expense categories**: Food & Dining, Transport, Utilities, Entertainment, Healthcare, Shopping, Other
4. **Description field**: Text input for transaction details
5. **Date picker**: Date input (defaults to today)
6. **Action buttons**: "Add Transaction"/"Update" button and "Cancel" button

### **Transaction List Display:**
Each transaction appears as a **card-like item** with:
- **Left side**:
  - A **colored dot** indicating the category (each category has its unique color)
  - **Transaction description** in bold text
  - **Category name and date** in smaller, gray text below
- **Right side**:
  - **Amount** displayed prominently with:
    - **Green color with "+" prefix** for income (e.g., "+€10.50")
    - **Red color with "-" prefix** for expenses (e.g., "-€10.50")
  - **Two action buttons**: "Edit" and "Delete"

### **Empty State:**
When no transactions exist, shows a friendly message: *"No transactions yet. Add your first transaction to get started!"*

---

## 📊 **Analytics Page**

The Analytics page provides visual insights and statistics about your financial data.

### **Layout & Visual Appearance:**
- **Page title** "Analytics" at the top
- Content organized in sections from top to bottom

### **Section 1: Summary Cards (Top Row)**
Three cards displayed side-by-side showing:
1. **Total Income** card - Shows total income amount in **green**
2. **Total Expenses** card - Shows total expenses in **red**
3. **Balance** card - Shows net balance:
   - **Green** if positive (more income than expenses)
   - **Red** if negative (more expenses than income)

All amounts are formatted with currency symbols (e.g., €1,500.00)

### **Section 2: Charts Grid (Below Summary)**
Two main charts arranged in a grid layout:

#### **1. Monthly Income vs Expenses (Bar Chart)**
- Shows **side-by-side vertical bars** for each month
- **Green bars** represent income for each month
- **Red bars** represent expenses for each month
- X-axis shows month labels (e.g., "Jan 2024", "Feb 2024")
- Y-axis shows monetary values
- Includes a **legend** to identify which color is income/expense
- Hovering over bars shows **tooltips** with exact amounts

#### **2. Spending by Category (Pie Chart)**
- Shows **color-coded pie slices** representing different spending categories
- Each slice is labeled with:
  - **Category name** (e.g., "Food & Dining")
  - **Percentage** of total spending (e.g., "35%")
- Each category has a **unique color** matching the dots from the Transactions page:
  - Food: Red
  - Transport: Orange
  - Utilities: Cyan
  - Entertainment: Pink
  - Healthcare: Teal
  - Shopping: Orange
  - etc.
- Includes a **legend** listing all categories with their colors
- Hovering shows **tooltips** with exact amounts

### **Empty States:**
- If no data exists, charts show: *"No data available"* or *"No expense data available"*

---

## 🎨 **Overall Design Characteristics:**

- **Clean, modern interface** with card-based layouts
- **Consistent color coding**: Green = income/positive, Red = expense/negative
- **Responsive design** that adapts to different screen sizes
- **Category color system** maintained throughout (same colors in transactions list and pie chart)
- **User-friendly** with clear labels, helpful empty states, and confirmation dialogs (e.g., "Are you sure you want to delete?")
