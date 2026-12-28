# Friend questions

Send the question, keep the key. One section per topic, newest question first. Added at the end of
every review by the **Friend questions** rules in `core/BOOTSTRAP.md`.

## 02b — StringBuilder

```text
StringBuilder: the list has 100,000 items. Is this code fast or slow? Why?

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
Interfaces: does this code compile? Why?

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
Inheritance: we call addAll(List.of("a", "b", "c")) on an empty set. What is count? Why?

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
Constructors: does this code compile? Why?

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

## 07 — Generics and erasure

```text
Java generics: does this class compile? Why?

class Printer {
    void print(List<String> xs) {}
    void print(List<Integer> xs) {}
}
```

- **Listen for**

  ‫"أيوه، دي overloading عادي لأن النوعين مختلفين."‬

- **Passes**

  ‫لا: الـ erasure بيمسح النوع، فالاتنين بيبقوا print(List) وده name clash وقت الـ compile.‬

- **If they get it**

  ‫ينفع نعمل add(1) على List<? extends Number>؟ لا: الـ compiler مايعرفش النوع الحقيقي جواها، فالـ extends للقراية بس.‬

- **If they're stuck**

  ‫وقت التشغيل، الـ List<String> بتبقى شكلها إيه؟‬

## 09a — Comparable vs Comparator

```text
TreeSet: what does this code print? Why?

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

## 10 — Streams

```text
Java streams: what does this print? Why?

List<String> seen = new ArrayList<>();
Stream<String> s = Stream.of("a", "b", "c")
        .peek(seen::add)
        .filter(x -> !x.equals("b"));
System.out.println(seen.size());
```

- **Listen for**

  ‫"3، لأن الـ peek عدّى على الـ 3 عناصر."‬

- **Passes**

  ‫صفر: مفيش terminal operation، فالـ pipeline متوصف بس ومفيش عنصر اتسحب.‬

- **If they get it**

  ‫لو زودنا findFirst() في الآخر؟ هيطبع 1: العناصر بتعدي واحد واحد، والـ a عدّت الـ filter فالـ findFirst وقف على طول.‬

- **If they're stuck**

  ‫مين في الـ stream ده اللي بيبدأ الشغل فعلاً؟‬

## 11 — Optional

```text
Java Optional: how many times does "DB hit" print? Why?

static String load() { System.out.println("DB hit"); return "db"; }

String a = Optional.of("cached").orElse(load());
String b = Optional.of("cached").orElseGet(() -> load());
```

- **Listen for**

  ‫"ولا مرة، لأن فيه قيمة في الاتنين."‬

- **Passes**

  ‫مرة واحدة: الـ argument بتاع orElse بيتحسب قبل الـ call دايماً، والـ orElseGet بياخد lambda بتتنفذ بس لو فاضي.‬

- **If they get it**

  ‫ينفع Optional يبقى field في الـ class؟ لا: هو معمول return type بس، والـ field يفضل nullable عادي.‬

- **If they're stuck**

  ‫جافا بتحسب الـ arguments بتاعة أي method امتى؟‬

## 12 — Exceptions

```text
Java exceptions: does this compile? Why?

try {
    Files.readString(Path.of("x.txt"));
} catch (Exception e) {
    System.out.println("general");
} catch (IOException e) {
    System.out.println("io");
}
```

- **Listen for**

  ‫"أيوه، وهيطبع general لو الملف مش موجود."‬

- **Passes**

  ‫لا: الـ Exception بيمسك الـ IOException قبله، فالـ catch التاني unreachable والـ compiler بيرفضه. الأضيق ييجي الأول.‬

- **If they get it**

  ‫لو بدلنا الترتيب والملف مش موجود، هيطبع إيه؟ io، لأن NoSuchFileException نوع من IOException.‬

- **If they're stuck**

  ‫هل IOException نوع من Exception؟ يبقى مين هيمسكها الأول؟‬

## 14 — Immutability

```text
Java immutability: what does this print? Why?

List<String> src = new ArrayList<>(List.of("a"));
List<String> view = Collections.unmodifiableList(src);
src.add("b");
System.out.println(view.size());
```

- **Listen for**

  ‫"1، لأن الـ view بقت unmodifiable."‬

- **Passes**

  ‫2: الـ unmodifiableList بتعمل view على نفس الـ list مش copy، فاللي معاه الأصل لسه بيغيّرها.‬

- **If they get it**

  ‫لو استخدمنا List.copyOf(src) بدلها؟ هيطبع 1، لأنها copy حقيقية مش view.‬

- **If they're stuck**

  ‫الـ view دي بتشاور على list جديدة ولا على نفس الـ src؟‬

## 17 — SQL indexes

```text
SQL indexes: can this query seek on the index, or does it scan? Why?

CREATE INDEX ix_orders_created ON orders(created_at);

SELECT * FROM orders WHERE YEAR(created_at) = 2026;
```

- **Listen for**

  ‫"seek، لأن فيه index على الـ column."‬

- **Passes**

  ‫scan: الـ function على الـ column بتخلي الـ index مايتستخدمش للـ seek. الحل range على created_at نفسه.‬

- **If they get it**

  ‫لو الـ index كان (customer_id, created_at) والـ WHERE على created_at بس؟ برضه مفيش seek، لأننا سبنا أول column.‬

- **If they're stuck**

  ‫الـ index مترتب على created_at ولا على YEAR(created_at)؟‬

## 45 — SQL window functions

```text
SQL: the salaries are 9000, 8000, 8000 and 7000. We want everyone on the second highest salary. Is this query correct? Why?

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
