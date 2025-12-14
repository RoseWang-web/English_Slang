# English Slang Explorer

Add a description of your project here.
The **English Slang Explorer** is a mobile application designed to help users learn contemporary English slang categorized by common themes (e.g., Awe, Anger, Compliments). Built using **React Native** and **Expo Router**, the app features a clean, two-screen structure with dynamic routing and interactive elements that reveal slang meanings and examples upon user input.

## Instructions for Build and Use

This project requires Node.js and the Expo CLI to run locally.

### Steps to build and/or run the software:

1. **Install Dependencies:** Navigate to the project directory and install the required Node modules.
    ```bash
    npm install
    # or
    yarn install
    ```
2. **Start the Development Server:** Start the Metro Bundler, which serves the application.
    ```bash
    npx expo start
    ```
3. **Run on Device/Emulator:**
    * **iOS/Android:** Scan the QR code displayed in your terminal or browser with the **Expo Go** app on your mobile device.
    * **Web:** Press 'w' in the terminal to open the application in a web browser.

### Instructions for using the software:

1. **Navigate Topics:** On the **Home Screen** (`English Slang Explorer`), tap one of the three topic blocks (e.g., "Slang for Awe & Surprise") to navigate to the detail screen.
2. **Explore Slang:** The **Topic Detail Screen** displays a list of slang terms for the selected category.
3. **Reveal Meaning:** Tap the **"Click to Reveal"** button on any slang card. This user input will immediately trigger a display change, showing the full meaning and an example sentence.

## Development Environment 

To recreate the development environment, you need the following software and/or libraries with the specified versions:

* **Node.js:** v18.x or later (LTS version recommended)
* **npm:** v9.x or later
* **React Native:** v0.73.x
* **Expo:** SDK v50.x
* **Expo Router:** v3.4.x
* **TypeScript:** v5.3.x

## Useful Websites to Learn More

I found these websites useful in developing this software:

* **[Expo Router Documentation](https://docs.expo.dev/router/introduction/)** - Essential for setting up file-based routing and dynamic paths (`[id].tsx`).
* **[React Native Documentation](https://reactnative.dev/docs/getting-started)** - Fundamental documentation for core components and Hooks.
* **[TypeScript in React Native](https://reactnative.dev/docs/typescript)** - Guidance on using type interfaces and fixing implicit 'any' type errors.
* **[Git Documentation](https://git-scm.com/doc)** - Used for version control, committing, and resolving SSH/HTTPS push errors.

## Future Work

The following items I plan to fix, improve, and/or add to this project in the future:

* [ ] **Add Audio Pronunciation:** Integrate text-to-speech (TTS) functionality so users can hear how each slang term is pronounced.
* [ ] **Implement Search/Filter:** Add a search bar to the Topic Detail Screen to allow users to quickly find specific slang terms.
* [ ] **Expand Data Set:** Increase the number of slang terms and categories in `constants/slang-data.ts`.
* [ ] **User Bookmark Functionality:** Implement local storage (e.g., using `AsyncStorage`) to allow users to save their favorite slang terms.