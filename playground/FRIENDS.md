# Friend questions

Send the question, keep the key. One section per topic, newest question first. Added at the end of
every review by the **Friend questions** rules in `core/BOOTSTRAP.md`.

## 02b — StringBuilder

```text
‫سؤال في الـ StringBuilder: الـ list فيها 100,000 عنصر. الكود ده سريع ولا بطيء؟ وليه؟‬

StringBuilder sb = new StringBuilder();
for (String x : list) {
    sb = new StringBuilder(sb).append(x);
}
```

- **Listen for**

  ‫"سريع، لأنه بيستخدم StringBuilder."‬

- **Passes**

  ‫بطيء: كل لفة بتعمل builder جديد وبتنسخ كل الحروف اللي فاتت، فالتكلفة O(n²).‬

- **If they get it**

  ‫تصلّحه إزاي؟ builder واحد بره الـ loop، وجوه الـ loop نعمل append بس.‬

- **If they're stuck**

  ‫الـ constructor بيعمل إيه بالـ sb القديم في كل لفة؟‬

## 04a — Abstract class vs interface

```text
‫سؤال في الـ interface: الكود ده هيعمل compile؟ وليه؟‬

interface Exporter {
    int count = 0;
    default void export() { count++; }
}
```

- **Listen for**

  ‫"آه، وكل object هيبقى ليه count بتاعه."‬

- **Passes**

  ‫لا: أي field في الـ interface بيبقى public static final لوحده، فماينفعش نغيّر قيمته.‬

- **If they get it**

  ‫لو كل class محتاج عدّاد خاص بيه؟ الـ interface يعرّف abstract method، وكل class ينفذها بـ field عنده.‬

- **If they're stuck**

  ‫إيه الـ modifiers اللي الـ compiler بيحطها على أي field جوه interface؟‬

## 04b — Composition over inheritance

```text
‫سؤال في الـ inheritance: عملنا addAll لـ List.of("a", "b", "c") على set فاضية. الـ count هيبقى كام؟ وليه؟‬

class CountingSet extends HashSet<String> {
    int count = 0;
    public boolean add(String s) { count++; return super.add(s); }
    public boolean addAll(Collection<? extends String> c) { count += c.size(); return super.addAll(c); }
}
```

- **Listen for**

  ‫"3، لأننا ضفنا 3 عناصر."‬

- **Passes**

  ‫6: الـ addAll بتزوّد 3، وبعدها الـ super.addAll بتنادي الـ add بتاعتنا 3 مرات كمان.‬

- **If they get it**

  ‫نمنع ده إزاي؟ composition: الـ class يحتفظ بـ private Set جواه بدل ما يعمل extends.‬

- **If they're stuck**

  ‫الـ super.addAll بتضيف كل عنصر بأنهي method، وبتاعة مين؟‬

## 04c — Constructors

```text
‫سؤال في الـ constructors: الكود ده هيعمل compile؟ وليه؟‬

class Parent { Parent(String name) {} }
class Child extends Parent { }
```

- **Listen for**

  ‫"لا، لأن الـ Child ناقصه الـ field name."‬

- **Passes**

  ‫لا: الـ compiler بيعمل للـ Child constructor فيه super() من غير arguments، والـ Parent معندوش constructor كده.‬

- **If they get it**

  ‫ينفع الـ constructor يبقى final؟ لا: هو أصلاً مابيتورثش، فمفيش override نمنعه.‬

- **If they're stuck**

  ‫أول سطر في أي constructor بيبقى إيه لو إحنا ماكتبناش حاجة؟‬

## 09a — Comparable vs Comparator

```text
‫سؤال في الـ TreeSet: الكود ده هيطبع إيه؟ وليه؟‬

Set<String> s = new TreeSet<>(Comparator.comparingInt(String::length));
s.add("fig");
s.add("kiwi");
s.add("pea");
System.out.println(s);
```

- **Listen for**

  ‫"الـ 3 كلمات، لأن مفيش اتنين equals بعض."‬

- **Passes**

  ‫[fig, kiwi]: الـ TreeSet بيعرف المكرر من الـ comparator مش من الـ equals، والـ pea طولها زي الـ fig فالنتيجة صفر.‬

- **If they get it**

  ‫نخليه يحتفظ بالـ 3 إزاي؟ نزوّد thenComparing بترتيب الكلمة نفسها، فالصفر يبقى معناه نفس الكلمة فعلاً.‬

- **If they're stuck**

  ‫الـ comparator هيرجع كام لما يقارن pea بـ fig؟‬

## 45 — SQL window functions

```text
‫سؤال في الـ SQL: المرتبات 9000 و 8000 و 8000 و 7000. عايزين كل اللي بياخدوا تاني أعلى مرتب. الـ query ده صح؟ وليه؟‬

SELECT name FROM (
    SELECT name, ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn
    FROM employees
) t
WHERE rn = 2
```

- **Listen for**

  ‫"صح، لأن رقم 2 هو تاني أعلى مرتب."‬

- **Passes**

  ‫لا: الـ ROW_NUMBER بيدي الـ 8000 الأولى رقم 2 والتانية رقم 3، فبيرجع واحد بس. الصح DENSE_RANK، وهيرجع الاتنين.‬

- **If they get it**

  ‫ليه ماحطيناش الـ window function في الـ WHERE على طول؟ لأنها بتتحسب في الـ SELECT، وده بعد الـ WHERE.‬

- **If they're stuck**

  ‫اكتب الرقم اللي هياخده كل مرتب من الأربعة.‬
