# Date Counter using Range Slider

A clean and minimalistic React mini-application that lets users shift a date forward or backward by a selected number of days.  
The counter supports:

- Manual numeric input (including negative numbers)
- Increment and decrement buttons
- A range slider for step size (1–10 days)
- Dynamic date calculation (days from today / days ago)

This project demonstrates controlled inputs, proper handling of negative values, React state management, and a simple UI layout.

---

## Features

### 1. **Date calculation**
Enter any number (positive, negative, or zero) to calculate the resulting date:

- `0` → Today  
- Positive → Days *from* today  
- Negative → Days *ago*

### 2. **Smooth numeric input**
The input allows typing values like:

- `-`
- `-10`
- `-100`

without React breaking the controlled input.

### 3. **Range slider**
A slider (1–10) controls how many days to add or subtract when clicking the `+` or `–` buttons.

### 4. **Responsive hover-styled card UI**
The app is centered on the page and includes:

- Card container with shadow
- Smooth hover animation
- Minimalistic, modern layout

---

## Preview

The UI includes:

- A range slider to choose the step size  
- A number input that supports negative values  
- Buttons to increment or decrement the value  
- A calculated readable date below the counter  

---

## Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/date-counter.git
cd date-counter
