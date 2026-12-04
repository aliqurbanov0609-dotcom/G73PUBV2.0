SCREEN: KITCHEN (ENGLISH ONLY)
Language rule: The entire application and UI must be strictly in English. Do NOT include any language switcher or non-English labels.

1. FIXED TOP HEADER
- Always pinned at the top (does not scroll or shift):
  `[ BACK ]   KITCHEN   [ HOME ]`
- Tap effect: both `BACK` and `HOME` trigger a brief white flash (`100ms`) on tap.
- Navigation:
  - `BACK` → navigates 1 step back (`navigation.goBack()`), returning to `SECTION SCREEN`.
  - `HOME` → always navigates directly to `SPLASH SCREEN`.

2. HERO CATEGORY IMAGE (STATIC PHOTO WITH CROSSFADE)
- Positioned directly below the header, displaying a large photo of the currently active category.
- When switching categories:
  - The previous category photo smoothly fades out.
  - The new category photo smoothly fades in (`300ms`).
  - The photo itself is completely static (no camera movement, no Ken Burns zoom, no video loop).

3. ANIMATED CATEGORY TITLE OVERLAY ON HERO
- Positioned over the lower portion of the Hero photo (e.g., `SANDWICHES & BREAKFAST`).
- Implemented as a separate text layer on top of the photo (not baked into the image).
- Every time the active category changes, the title re-triggers its entrance animation:
  - Slides/pops in with a subtle bounce and warm yellow neon glow, then settles and stays static until the next category switch.

4. HORIZONTAL CATEGORY TABS
- Placed directly below the Hero block.
- Shows ~3 category pill buttons at a time with the rest accessible via horizontal swipe (`overflow-x: auto`):
  `SANDWICHES & BREAKFAST | STARTERS | SALADS | SOUPS | PASTA & GARNISH | MAIN COURSE POULTRY | MAIN COURSE MEAT | MAIN COURSE SEA FOOD | DESSERTS & HOT DRINKS`
- Behavior:
  - Tapping a category selects it, highlights it with a bright yellow neon glow (inactive tabs remain dark/grey), and automatically scrolls/centers the active tab into view.

5. VERTICALLY SCROLLABLE DISH LIST
- Positioned below the category tabs; scrolls **vertically only** (`overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; scroll-snap-type: y proximity;`).
- Header, Hero, and Category Tabs stay fixed above while only the dish list scrolls.
- No horizontal card swiping. Displays ~5 cards in view with all remaining dishes in the active category accessible by scrolling down.
- Switching categories immediately replaces the list with the selected category's dishes.

6. ACTIONABLE DISH CARDS (GLOBAL CLICKABILITY RULE)
- Every dish card is a single interactive `<button>` element (`100%` hit-area from edge to edge — never place an invisible overlay button on top of a card).
- Layout: Dish name on the left — Price in `₼` on the right.
- States & Effects:
  - **Idle**: dark surface with a subtle yellow neon border glow.
  - **Hover / Press**: `transform: scale(1.03)`, background shifts from `#000` to `#111200`, and border glow doubles (`box-shadow: 0 0 22px rgba(255,212,0,0.8), inset 0 0 10px rgba(255,212,0,0.3)`).
  - **Active / Click**: border flashes white for `0.1s` (`100ms`), then returns to yellow.

7. COMPLETE KITCHEN MENU DATA (9 CATEGORIES)

Sandwiches & Breakfast
- Chilli Cheese Hot Dogs — 8 ₼
- Toasted Sandwich — 9 ₼
- Bacon Roll — 9 ₼
- Omelette — 11 ₼
- Chicken Burrito — 12 ₼
- Chicken Burger — 13 ₼
- Ala Mexicana Chicken — 13 ₼
- Hamburger — 15 ₼ (+ Cheese 2 ₼, + Bacon 2 ₼)
- Chicken Breast Sandwich — 15 ₼
- Fish Sandwich — 15 ₼
- Ala Mexicana Beef — 15 ₼
- Beef Burrito — 15 ₼
- Club Sandwich — 18 ₼
- Steak Sandwich — 18 ₼
- Chicken Quesadilla — 18 ₼
- Full English Breakfast — 20 ₼
- Smoked Salmon Sandwich — 20 ₼
- Beef Quesadilla — 20 ₼

Starters
- Onion Rings — 5 ₼
- Khinkali — 5 ₼
- Potato Skins — 6 ₼
- Spring Rolls — 6 ₼
- Fried Smoked Cheese — 6 ₼
- Fried Mushrooms — 7 ₼
- Chicken Cajun Nuggets — 8 ₼
- Chicken Wings — 8 ₼
- Fried Halloumi — 8 ₼
- Scampi — 10 ₼
- Cheese Nachos — 10 ₼
- Chicken Cheese Nachos — 13 ₼
- Beef Cheese Nachos — 15 ₼

Salads
- Fresh Salad — 7 ₼
- Chicken Salad — 8 ₼
- Greek Salad — 9 ₼
- Tuna Salad — 10 ₼
- Chicken Caesar — 12 ₼
- Shrimp Cocktail — 15 ₼
- Seafood Caesar — 17 ₼
- Smoked Salmon Salad — 17 ₼

Soups
- Lentil Soup — 5 ₼
- Tomato Cream Soup — 5 ₼
- Dushbara — 5 ₼
- Beef Veggie Soup — 6 ₼
- Chicken Noodle Soup — 6 ₼
- Mushroom Cream Soup — 6 ₼

Pasta & Garnish
- French Fries — 7 ₼
- Garlic Cheesy Mash — 9 ₼
- Cheesy Fries — 10 ₼
- Penne Arrabbiata — 13 ₼
- Spaghetti Bolognese — 15 ₼
- Spaghetti Carbonara — 15 ₼
- Penne Alfredo — 15 ₼
- Singapore Noodles — 15 ₼
- Special Fried Rice — 15 ₼
- Salami Pizza — 15 ₼
- Chicken Pizza — 15 ₼

Main Course Poultry
- Schnitzel — 13 ₼
- Chicken Pie — 15 ₼
- Roast Chicken — 15 ₼
- Chicken alla Italiana — 17 ₼
- Chicken Cordon Bleu — 17 ₼
- Manchurian Chicken — 18 ₼
- Chicken ala Parisienne — 18 ₼
- Chicken Korma — 18 ₼
- Chicken Tikka Masala — 18 ₼
- Chicken Curry — 18 ₼
- Chicken Fajitas — 18 ₼
- Chicken Skewer Kebab — 18 ₼
- Chicken & Prawns — 25 ₼

Main Course Meat
- Beef Sausage & Chips — 10 ₼
- Bangers & Mash — 17 ₼
- Steak Pie — 19 ₼
- Lamb Chops Kebab — 23 ₼
- Liver, Onion & Bacon — 23 ₼
- Lamb Shank — 24 ₼
- Osso Buco — 25 ₼
- Veal ala Parisienne — 27 ₼
- Pork Chop — 27 ₼
- Chorizo Steak — 35 ₼
- Sabana Steak — 35 ₼
- Steak — 35 ₼
- Filet Mignon — 35 ₼
- Beef Skewer Kebab — 35 ₼
- Ribeye Steak — 35 ₼

Main Course Sea Food
- Fish & Chips — 19 ₼
- Special Prawns — 25 ₼
- Mushroom Prawns — 25 ₼
- Prawns & Chicken — 25 ₼
- Bacon-Wrapped Prawns — 25 ₼
- Breaded Prawns & Tartar — 25 ₼

Desserts & Hot Drinks
- Tea — 2 ₼
- Apple Pie — 5 ₼
- Ice Cream — 5 ₼
- Coffee — 5 ₼
- Cappuccino — 5 ₼
- Hot Chocolate — 5 ₼