# Mini Khata documents ki Roman Urdu mein wazahat

Yeh document `spec.md`, `plan.md`, `tasks.md`, aur `AGENTS.md` ko asaan Roman Urdu mein samjhata hai. Is ka maqsad yeh hai ke aap HR team ko bata saken ke project kya banata hai, usay kaise banaya jayega, aur AI ko kin hudood mein kaam karna hai.

## Project ka seedha sa khulasa

Mini Khata dukandaar ke liye aik simple page hai. Dukandaar customer add karega, us ka udhaar aur payment record karega, aur har customer ka baqi balance dekhega. Yeh customer ke liye alag dashboard ya login system nahi hai. Data usi browser ke `localStorage` mein rahega, is liye refresh ke baad bhi nazar aayega, lekin doosray device par khud-ba-khud share nahi hoga.

## `spec.md` — Kya banana hai?

Spec project ki requirements batati hai: app ka maqsad, features, rules, mushkil surat-e-haal, aur woh cheezen jo project mein shamil nahi.

### Goal aur features

- Dukandaar aik customer ka naam, phone number aur udhaar limit darj kar sakta hai.
- Dukandaar customer ke naam par udhaar ya payment record kar sakta hai.
- Page tamam customers aur un ka current balance dikhata hai.
- Agar koi action qabool na ho, to page wajah ka saaf paigham dikhata hai.
- Page refresh karne ke baad bhi data rehta hai.

### Rules R1 se R7

- **R1 — Customer ki maloomat:** Naam, phone number aur 0 se zyada poori-rupee limit zaroori hai. Aik hi phone number par do customers nahi ho sakte.
- **R2 — Amount ki jaanch:** Udhaar aur payment ki raqam poori rupees mein ho aur 0 se zyada ho. Misal ke taur par 0, minus raqam, ya decimal amount qabool nahi.
- **R3 — Balance ka hisaab:** Customer ka balance us ke tamam udhaar mein se us ki tamam payments minus karke niklega. Har customer ka hisaab alag rahega.
- **R4 — Udhaar ki limit:** Naya udhaar balance ko limit se upar nahi le ja sakta. Agar balance bilkul limit ke barabar ho jaye to woh qabool hai.
- **R5 — Payment ki had:** Customer jitna qarzdaar hai, payment us se zyada nahi ho sakti.
- **R6 — Refusal par data mehfooz:** Ghalat ya mana ki gayi request se data/balance nahi badlega, aur user ko saaf error paigham milega.
- **R7 — Refresh ke baad data:** Page dobara load ya refresh karne par pehle ka data wapas dikhna chahiye.

### Edge cases

Edge cases woh suratain hain jahan user ghalat ya hadd se zyada value de sakta hai. Spec ke mutabiq missing customer info, duplicate phone, ghalat limit, 0/minus/decimal amount, limit se zyada udhaar, aur balance se zyada payment ko rokna hai. Har refusal par data bilkul pehle jaisa rehna aur wajah ka paigham dikhna chahiye. Customers ke transactions bhi aik doosray se alag rehne chahiye.

### Not included

Is pehle version mein customer-facing dashboard, customer accounts, login, admin/staff roles, online payment, SMS, ya brief se bahar ke features nahi banane. Yani yeh aik shopkeeper-operated page hai; alag client ya staff portal nahi.

## `plan.md` — Kaise banana hai?

Plan batata hai ke har file ka kya kaam hoga, data kis tarah rakha jayega, rules ke liye kaun se functions honge, aur app ko kaise check karenge.

### Files ka kaam

- **`index.html`:** Page ka bunyadi structure aur forms.
- **`logic.js`:** Customer aur transaction ke business rules. Yeh page ya `localStorage` ko seedha nahi chhoota.
- **`ui.js`:** Forms ke actions sambhalta hai, customers/balances aur messages dikhata hai, aur data ko browser storage mein save/load karta hai.
- **`tests.html`:** Browser mein tests kholne ka page.
- **`tests.js`:** Assignment ke diye gaye T1-T8 tests. Inhein nahi badalna; assignment mein client ki nayi rule change aaye tab apne tests add karne hain.
- **`test-tool.js`:** Tests chalane ke helper functions; is file ko nahi badalna.

### Data aur balance

Har customer ke record mein `name`, `phone`, `limit`, aur us ke transactions ki list hogi. Har transaction mein type (`udhaar` ya `payment`), amount aur date hogi. Balance transactions se calculate hoga: tamam udhaar minus tamam payments. Balance ko alag se save nahi karna, warna woh transactions ke hisaab se mukhtalif ho sakta hai.

`createKhata(savedData)` pehle se save shuda data le sakta hai. `getData()` save karne ke liye current records deta hai. `ui.js` us data ko JSON bana kar browser ke `localStorage` mein rakhega aur page khulte waqt wapas load karega. Yeh aik browser/device ki local saving hai, online database ya devices ke darmiyan sync nahi.

### Functions aur rules ka rabta

- `createKhata(savedData)`: khata system banata hai aur optional saved data load karta hai.
- `addCustomer({ name, phone, limit })`: R1 ke mutabiq customer ki required fields, positive whole-number limit aur unique phone check karta hai.
- `addUdhaar(phone, amount, date)`: R2 mein amount check karta hai, R4 mein udhaar limit check karta hai, aur R3 ke liye transaction record karta hai.
- `addPayment(phone, amount, date)`: R2 mein amount check karta hai, R5 mein balance se zyada payment rokta hai, aur R3 ke liye payment record karta hai.
- `getBalance(phone)`: diye gaye phone wale customer ka balance nikalta hai (R3).
- `getData()`: save karne ke liye customer aur transaction data deta hai (R7).
- Teenon `add` functions kamyabi par `{ ok: true }` aur refusal par `{ ok: false, error: "clear message" }` dete hain. Refusal se data nahi badalna chahiye (R6).
- Business rules `logic.js` mein honge; `ui.js` un functions ko call karke result page par dikhayega.

### Testing ka tareeqa

`tests.html` khol kar T1-T8 chalane hain; yeh R1-R6 ke bunyadi behavior ko check karte hain. Phir page ko haath se use karke customer add karna, udhaar, payment aur balance dekhna hai. Duplicate phone, invalid amount, limit se zyada udhaar aur balance se zyada payment bhi try karni hai. Aakhir mein page refresh karke R7 check karna hai.

## `tasks.md` — Kaam kin marahil mein hoga?

Tasks chhotay aur order mein rakhe gaye hain. Har task ke saath relevant rule aur usay verify karne ka check diya gaya hai. Sab par `[ ]` hai kyun ke implementation abhi shuru nahi hui; kaam aur check mukammal hone ke baad hi `[x]` kiya jayega. Assignment ke mutabiq aik waqt mein aik task karna hai.

1. **Task 1 (R1):** `logic.js` mein customer banana aur required info, limit, duplicate phone check karna. T3 aur manual invalid/valid customer cases check karne hain.
2. **Task 2 (R2, R3):** Udhaar/payment record karna, amount validate karna aur har customer ka alag balance nikalna. T1, T2, T4 aur T8 chalane hain.
3. **Task 3 (R4):** Udhaar limit lagani. T5 aur T6 se exact limit qabool aur aik rupiya zyada reject hona check karna hai.
4. **Task 4 (R5):** Balance se bari payment rokni. T7 aur unchanged balance check karna hai.
5. **Task 5 (R6):** Har refusal par clear error aur no data change yaqini banana. T6/T7 ke results aur balance dekhne hain.
6. **Task 6 (R1-R6):** `index.html` aur `ui.js` mein aik shopkeeper page banana: customer form, udhaar/payment actions, balance list aur error messages. Mukhtalif actions ko haath se check karna hai.
7. **Task 7 (R7):** `localStorage` se data save/load karna. Customer aur transactions add karke refresh ke baad un ka rehna verify karna hai.
8. **Task 8 (R1-R7):** Tamam tests aur manual checks dobara chalana. T1-T8 pass hon aur refresh ke baad bhi app kaam kare.

## `AGENTS.md` — AI ko kaun se rules follow karne hain?

Yeh file AI ke kaam karne ka tareeqa aur technical hudood batati hai. Is mein app ki user-facing requirements nahi, balkeh AI ke liye instructions hain.

### How we work

AI pehle spec, plan aur tasks parhega. In documents ke mukammal hone se pehle app code nahi likhega. Har dafa aik task karega aur ruk kar review ka mauqa dega. Agar rule unclear ho to andaza lagane ke bajaye sawal karega. Client rule badle to code se pehle spec, plan aur tasks update honge.

### Tech rules

Project sirf HTML, CSS aur JavaScript use karega; koi library install ya build step nahi. `logic.js` rules sambhalega aur page/storage se alag rahega; `ui.js` interface aur `localStorage` sambhalega. Normal script tags use honge, modules nahi. Diye gaye `tests.html`, `test-tool.js`, aur T1-T8 ko nahi badalna.

### Function names

`AGENTS.md` function names aur un ke inputs pehle se tay karta hai taa-ke tests aur implementation aik doosray ke saath kaam kar saken. `createKhata(savedData)` khata banata hai; `addCustomer`, `addUdhaar`, aur `addPayment` actions hain; `getBalance` balance deta hai; aur `getData` save hone wala data deta hai. Date ka format `YYYY-MM-DD` hai. Add functions ka result success ya clear error ke format mein hona chahiye.

### My rules

- **Changes chhotay aur samajhne mein asaan:** AI ghair-zaroori complexity na laaye aur naye ya tabdeel kiye gaye code ko simple alfaaz mein samjhaye.
- **Sirf fictional data:** Examples aur tests mein asli logon ke naam ya phone numbers use na hon.
- **Har task ke baad rukna:** AI bataye ke kaun si files badli aur kya exact checks chalaye; phir user ke review ka intezar kare.

## HR team ko bol kar samjhane ke liye chhota jawab

"Mera project Mini Khata hai, jo dukandaar ko customers ka udhaar aur payment record karne aur balance dekhne deta hai. `spec.md` batata hai ke app kya karegi aur R1 se R7 tak rules kya hain. `plan.md` batata hai ke files, data, functions aur tests kaise organize honge. `tasks.md` kaam ko aath chhotay, checkable steps mein divide karta hai. `AGENTS.md` AI ko batata hai ke woh aik waqt mein aik task kare, diye gaye tools aur function names follow kare, aur har step par review ke liye rukay. Data browser ke `localStorage` mein rahega; is liye refresh ke baad bachega magar devices ke darmiyan sync nahi hoga. Login ya alag customer dashboard is version ka hissa nahi."
