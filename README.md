# JS Events - The Hacking Project Exercise

Interactive Bootstrap album page with 9 progressive JavaScript event-handling features.

Built as part of **The Hacking Project** JavaScript & DOM events training.

## Features Implemented

| #  | Feature Description                                                                 | Trigger                     | Behavior                                                                 |
|----|--------------------------------------------------------------------------------------|-----------------------------|--------------------------------------------------------------------------|
| 1  | Footer click counter                                                                | Click anywhere on `<footer>`| Logs `"click number X"` (X increments) to console                        |
| 2  | Hamburger menu toggle                                                               | Click navbar toggler button | Shows/hides the top hidden header (toggles `.collapse` class)            |
| 3  | First card text turns red (permanent)                                               | Click "Edit" on 1st card    | Card text becomes red and stays red                                      |
| 4  | Second card text toggles green                                                      | Click "Edit" on 2nd card    | Toggles between green text and normal                                    |
| 5  | Nuclear option – disable/re-enable Bootstrap                                        | Double-click navbar         | Removes/restores Bootstrap CSS (page goes raw HTML → nice again)         |
| 6  | Card minimization on hover                                                          | Hover "View" button         | Hides text, shrinks image to 20%, reversible on mouseout                 |
| 7  | Rotate cards forward (last → first)                                                 | Click right arrow `==>`     | Moves the last card to the top-left position                             |
| 8  | Rotate cards backward (first → last)                                                | Click left arrow `<=`       | Moves the first card to the bottom-right position                        |
| 9  | Logo keyboard shortcuts (a/y/p/b)                                                   | Focus logo + press key      | a = left 4 cols • y = center 4 cols • p = right 4 cols • b = reset       |

## Technologies

- HTML5
- CSS (Bootstrap 4.3.1 via CDN)
- Vanilla JavaScript (no framework)
- Event handling: `addEventListener`, `click`, `dblclick`, `mouseover`, `mouseout`, `keypress`
- DOM manipulation: `classList.toggle`, `style`, `insertBefore`, `appendChild`, link `disabled`

## How to Run

1. Clone the repository
   ```bash
   git clone https://github.com/YOUR-USERNAME/js-events-thp.git
   cd js-events-thp