# 🏋️ IRON LOG Fitness Tracker

A comprehensive personal fitness tracking web application that allows you to log workouts, track your weight, and calculate your BMI directly on your local machine.

![Fitness Tracker Demo](demo.webp)

## Overview

Iron Log is a self-hosted web application tailored for detailed fitness tracking over a 6-month period. All of your personal metrics, dietary details, and workout logs remain local and private, saved securely as JSON data. 

## Features

* **Dashboard**: View live statistics including your current weight, active BMI, daily log streaks, and workout sessions completed this week.
* **Weight and BMI Tracking**: Keep a daily log of your weight. The application will automatically calculate your BMI and display it using a visual gauge.
* **Workout Log**: Stay on track with daily exercises. Check off specific movements according to a Push, Pull, Legs split, and add personal notes on your performance.
* **Progress Visualization**: View dynamic charts illustrating your weight changes and workout frequency over time.
* **Diet and Supplement Plans**: Reference integrated meal and supplement protocols for different phases (Bulk or Shred).
* **Notes**: Keep a personal journal of your journey, energy levels, and personal records.
* **Settings**: Configure your profile, height, and target goals.

## Quick Start

Follow these steps to run the application locally on your machine.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/akarsh01/Fitness-Tracker.git
   cd Fitness-Tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local server:**
   ```bash
   npm start
   ```

4. **Access the Application:**
   Open your browser and navigate to `http://localhost:3000`.

## Data Storage

Your profile, history, and notes are saved entirely locally in the `progress.json` file in the root directory. Make sure to back up this file to ensure you do not lose your historical data.
