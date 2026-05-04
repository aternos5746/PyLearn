/**
 * curriculum.js
 * Single source of truth for all lesson metadata, quiz questions,
 * starter code, and expected output simulation.
 *
 * Each lesson has:
 *   id        — unique string, used as localStorage key
 *   level     — 'beginner' | 'intermediate' | 'advanced'
 *   num       — 1-based position within the level
 *   title     — display title
 *   subtitle  — one-line topic summary shown in sidebar/list
 *   duration  — estimated minutes
 *   content   — HTML string rendered inside the lesson body
 *   starter   — default code in the editor
 *   solution  — array of strings expected in correct output
 *   quiz      — array of { question, options[], correct (0-based index), explanation }
 */

const CURRICULUM = {

  /* ═══════════════════════════════════════════════════════
     BEGINNER — 15 lessons
  ═══════════════════════════════════════════════════════ */
  beginner: [

    {
      id: 'b01', level: 'beginner', num: 1,
      title: 'Introduction to Python',
      subtitle: 'What Python is, the REPL, your first script',
      duration: 35,
      content: `
        <h3>What is Python?</h3>
        <p>Python is a high-level, interpreted programming language created by Guido van Rossum in 1991. It emphasises readability — Python code often reads like plain English. It runs everywhere: web servers, data science, automation, AI, and more.</p>
        <h3>How Python runs your code</h3>
        <p>When you run a <code>.py</code> file, the CPython interpreter reads each line, compiles it to <strong>bytecode</strong>, and executes it on the Python Virtual Machine. You never see this — it just runs.</p>
        <div class="callout tip"><strong>The REPL:</strong> Type <code>python3</code> in a terminal to open an interactive shell. You can type expressions and see results instantly — perfect for experimenting.</div>
        <h3>Your first script</h3>
        <p>The classic starting point. <code>print()</code> writes output to stdout. Strings can use single or double quotes — Python treats them identically.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">hello.py</span></div><pre><span class="c-comment"># This is a comment — Python ignores it</span>
<span class="c-fn">print</span>(<span class="c-string">"Hello, World!"</span>)
<span class="c-fn">print</span>(<span class="c-string">'Single quotes work too'</span>)
<span class="c-fn">print</span>(<span class="c-num">2</span> + <span class="c-num">2</span>)  <span class="c-comment"># prints 4</span></pre></div>
        <h3>Indentation matters</h3>
        <p>Python uses <strong>indentation</strong> (4 spaces by default) to define code blocks. Unlike C or JavaScript, there are no curly braces. Inconsistent indentation raises an <code>IndentationError</code>.</p>
        <div class="callout warning"><strong>No semicolons needed.</strong> Each statement goes on its own line. You can use semicolons to put two statements on one line, but it's considered bad style.</div>`,
      starter: `# Welcome to PyLearn!
# Run this code to see Python in action.

print("Hello, World!")
print("Python version: 3.x")
print("2 + 2 =", 2 + 2)
print("10 / 3 =", 10 / 3)

# Try changing the message above and running again!`,
      solution: ['Hello, World!', 'Python version', '2 + 2 = 4'],
      quiz: [
        { question: 'What symbol starts a comment in Python?', options: ['// comment', '/* comment */', '# comment', '-- comment'], correct: 2, explanation: 'Python uses # for single-line comments. There are no multi-line comment syntax characters — use triple-quoted strings or multiple # lines.' },
        { question: 'Python uses ________ to define code blocks instead of curly braces.', options: ['Semicolons', 'Parentheses', 'Indentation', 'Brackets'], correct: 2, explanation: 'Python relies on consistent indentation (4 spaces is standard). This enforces readable code but means an IndentationError will crash your program.' },
        { question: 'Which of these is a valid Python print statement?', options: ['print "hello"', 'echo("hello")', 'console.log("hello")', 'print("hello")'], correct: 3, explanation: 'In Python 3, print is a function — it requires parentheses. print "hello" was valid in Python 2 but raises a SyntaxError in Python 3.' },
      ]
    },

    {
      id: 'b02', level: 'beginner', num: 2,
      title: 'Variables and Data Types',
      subtitle: 'int, float, str, bool — assignment and type()',
      duration: 45,
      content: `
        <h3>Variables</h3>
        <p>A variable is a name that points to a value in memory. Python is <strong>dynamically typed</strong> — you don't declare a type. The type is inferred from the value you assign.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">variables.py</span></div><pre>name = <span class="c-string">"Alice"</span>      <span class="c-comment"># str</span>
age = <span class="c-num">30</span>            <span class="c-comment"># int</span>
height = <span class="c-num">1.75</span>       <span class="c-comment"># float</span>
is_student = <span class="c-keyword">True</span>  <span class="c-comment"># bool</span>

<span class="c-fn">print</span>(<span class="c-fn">type</span>(name))   <span class="c-comment"># &lt;class 'str'&gt;</span>
<span class="c-fn">print</span>(<span class="c-fn">type</span>(age))    <span class="c-comment"># &lt;class 'int'&gt;</span></pre></div>
        <h3>The four core types</h3>
        <p><strong>int</strong> — whole numbers, any size. <strong>float</strong> — decimal numbers (IEEE 754 double precision). <strong>str</strong> — text, immutable sequences of characters. <strong>bool</strong> — <code>True</code> or <code>False</code> (subclass of int: True == 1, False == 0).</p>
        <h3>Type conversion</h3>
        <p>Convert between types using built-in functions: <code>int()</code>, <code>float()</code>, <code>str()</code>, <code>bool()</code>.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">conversion.py</span></div><pre>x = <span class="c-string">"42"</span>
<span class="c-fn">print</span>(<span class="c-fn">int</span>(x) + <span class="c-num">8</span>)    <span class="c-comment"># 50</span>
<span class="c-fn">print</span>(<span class="c-fn">float</span>(<span class="c-string">"3.14"</span>)) <span class="c-comment"># 3.14</span>
<span class="c-fn">print</span>(<span class="c-fn">str</span>(<span class="c-num">100</span>))       <span class="c-comment"># "100"</span>
<span class="c-fn">print</span>(<span class="c-fn">bool</span>(<span class="c-num">0</span>))        <span class="c-comment"># False</span>
<span class="c-fn">print</span>(<span class="c-fn">bool</span>(<span class="c-string">""</span>))       <span class="c-comment"># False — empty string is falsy</span></pre></div>
        <div class="callout tip"><strong>Multiple assignment:</strong> <code>a, b, c = 1, 2, 3</code> assigns three variables at once. <code>a = b = c = 0</code> sets all three to zero.</div>`,
      starter: `# Experiment with variables and types

name = "Alice"
age = 30
height = 1.75
is_student = True

# Print each variable and its type
print(name, type(name))
print(age, type(age))
print(height, type(height))
print(is_student, type(is_student))

# Type conversion
print(int("99") + 1)     # Should print 100
print(str(age) + " years old")`,
      solution: ['Alice', 'int', '100', 'years old'],
      quiz: [
        { question: 'What does type("hello") return?', options: ["<class 'int'>", "<class 'str'>", "<class 'text'>", 'String'], correct: 1, explanation: "type() returns the class of the object. Strings belong to the 'str' class, so type(\"hello\") returns <class 'str'>." },
        { question: 'What is the result of bool(0)?', options: ['True', 'False', '0', 'None'], correct: 1, explanation: 'In Python, 0, empty strings, empty lists, and None are all "falsy" — bool() converts them to False. Any non-zero number is truthy.' },
        { question: 'Which is valid Python variable assignment?', options: ['int x = 5', 'var x = 5', 'x = 5', 'x := 5 (at top level)'], correct: 2, explanation: 'Python uses simple assignment: x = 5. No type declaration needed. := is the walrus operator for use inside expressions, not standalone assignment.' },
      ]
    },

    {
      id: 'b03', level: 'beginner', num: 3,
      title: 'Strings',
      subtitle: 'Indexing, slicing, f-strings, methods',
      duration: 45,
      content: `
        <h3>What is a string?</h3>
        <p>A string is a <strong>sequence of characters</strong>. Strings are immutable — you can't change individual characters. Every string operation returns a new string.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">strings.py</span></div><pre>name = <span class="c-string">"Python"</span>
<span class="c-fn">print</span>(name[<span class="c-num">0</span>])    <span class="c-comment"># P (first char)</span>
<span class="c-fn">print</span>(name[-<span class="c-num">1</span>])   <span class="c-comment"># n (last char)</span>
<span class="c-fn">print</span>(name[<span class="c-num">1</span>:<span class="c-num">4</span>])  <span class="c-comment"># yth</span>
<span class="c-fn">print</span>(name[::<span class="c-num">-1</span>]) <span class="c-comment"># nohtyP (reversed)</span></pre></div>
        <h3>f-strings</h3>
        <p>The modern way to embed values in strings. Prefix the string with <code>f</code> and use <code>{}</code> to insert any expression.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">fstrings.py</span></div><pre>name = <span class="c-string">"Alice"</span>
age = <span class="c-num">30</span>
<span class="c-fn">print</span>(<span class="c-string">f"</span>{name}<span class="c-string"> is </span>{age}<span class="c-string"> years old"</span>)
<span class="c-fn">print</span>(<span class="c-string">f"Next year: </span>{age + <span class="c-num">1</span>}<span class="c-string">"</span>)
<span class="c-fn">print</span>(<span class="c-string">f"Pi ≈ </span>{<span class="c-num">3.14159</span>:.2f}<span class="c-string">"</span>)  <span class="c-comment"># Pi ≈ 3.14</span></pre></div>
        <h3>Common methods</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">methods.py</span></div><pre>s = <span class="c-string">"  Hello, World!  "</span>
<span class="c-fn">print</span>(s.strip())            <span class="c-comment"># "Hello, World!"</span>
<span class="c-fn">print</span>(s.lower())            <span class="c-comment"># "  hello, world!  "</span>
<span class="c-fn">print</span>(s.upper())            <span class="c-comment"># "  HELLO, WORLD!  "</span>
<span class="c-fn">print</span>(s.replace(<span class="c-string">"World"</span>, <span class="c-string">"Python"</span>))
<span class="c-fn">print</span>(<span class="c-string">"a,b,c"</span>.split(<span class="c-string">","</span>))    <span class="c-comment"># ['a', 'b', 'c']</span>
<span class="c-fn">print</span>(<span class="c-string">" "</span>.join([<span class="c-string">"hello"</span>, <span class="c-string">"world"</span>])) <span class="c-comment"># "hello world"</span></pre></div>
        <div class="callout tip"><strong>len():</strong> Use <code>len(s)</code> to get the number of characters. Works on any sequence — strings, lists, tuples.</div>`,
      starter: `greeting = "Hello, Alice!"

# 1. Print just the first word (slice it out)
print(greeting[:5])

# 2. Print in uppercase
print(greeting.upper())

# 3. Replace Hello with Hey
print(greeting.replace("Hello", "Hey"))

# 4. Count lowercase letter 'l'
print(greeting.lower().count("l"))

# 5. f-string: combine name and length
name = "Alice"
print(f"{name} has {len(name)} letters")`,
      solution: ['Hello', 'HELLO, ALICE!', 'Hey, Alice!', '3', 'Alice has 5 letters'],
      quiz: [
        { question: 'What does "Python"[1:4] return?', options: ['"Pyt"', '"yth"', '"ytho"', '"thon"'], correct: 1, explanation: 'Slicing [1:4] starts at index 1 (y) and stops before index 4. So indices 1,2,3 give "yth".' },
        { question: 'Which method joins a list of strings into one string?', options: ['.split()', '.concat()', '.join()', '.merge()'], correct: 2, explanation: '",".join(["a","b","c"]) produces "a,b,c". The string you call join on becomes the separator.' },
        { question: 'What does "hello".upper() return?', options: ['"hello"', '"Hello"', '"HELLO"', 'Error'], correct: 2, explanation: '.upper() returns a new string with all characters converted to uppercase. The original string is unchanged.' },
      ]
    },

    {
      id: 'b04', level: 'beginner', num: 4,
      title: 'Lists',
      subtitle: 'Creation, indexing, mutation, methods',
      duration: 50,
      content: `
        <h3>What is a list?</h3>
        <p>A list is an <strong>ordered, mutable sequence</strong> of items. Items can be of any type, including mixed types. Lists are defined with square brackets.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">lists.py</span></div><pre>fruits = [<span class="c-string">"apple"</span>, <span class="c-string">"banana"</span>, <span class="c-string">"cherry"</span>]
<span class="c-fn">print</span>(fruits[<span class="c-num">0</span>])    <span class="c-comment"># apple</span>
<span class="c-fn">print</span>(fruits[-<span class="c-num">1</span>])   <span class="c-comment"># cherry</span>
fruits[<span class="c-num">1</span>] = <span class="c-string">"blueberry"</span>  <span class="c-comment"># mutation</span>
<span class="c-fn">print</span>(fruits)       <span class="c-comment"># ['apple', 'blueberry', 'cherry']</span></pre></div>
        <h3>Common list methods</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">list_methods.py</span></div><pre>nums = [<span class="c-num">3</span>, <span class="c-num">1</span>, <span class="c-num">4</span>, <span class="c-num">1</span>, <span class="c-num">5</span>]
nums.append(<span class="c-num">9</span>)       <span class="c-comment"># add to end</span>
nums.insert(<span class="c-num">0</span>, <span class="c-num">0</span>)   <span class="c-comment"># insert at index</span>
nums.remove(<span class="c-num">1</span>)       <span class="c-comment"># remove first 1</span>
nums.sort()           <span class="c-comment"># sort in place</span>
<span class="c-fn">print</span>(nums)
<span class="c-fn">print</span>(<span class="c-fn">len</span>(nums))      <span class="c-comment"># length</span>
<span class="c-fn">print</span>(<span class="c-fn">sum</span>(nums))      <span class="c-comment"># sum</span></pre></div>
        <div class="callout tip"><strong>List slicing</strong> works like strings: <code>fruits[1:3]</code>, <code>fruits[::-1]</code> to reverse.</div>
        <div class="callout warning"><strong>copy() vs =:</strong> <code>b = a</code> makes b point to the same list. <code>b = a.copy()</code> makes an independent copy.</div>`,
      starter: `# Work with this list
scores = [85, 92, 78, 95, 88, 72, 91]

# 1. Print the highest score
print(max(scores))

# 2. Print the average (sum / length)
print(sum(scores) / len(scores))

# 3. Sort and print
scores.sort()
print(scores)

# 4. Append a new score and print length
scores.append(100)
print(len(scores))

# 5. Print only the top 3 (last 3 after sort)
print(scores[-3:])`,
      solution: ['95', '85.86', '[72, 78, 85, 88, 91, 92, 95]', '8', '[92, 95, 100]'],
      quiz: [
        { question: 'What method adds an item to the end of a list?', options: ['.add()', '.push()', '.append()', '.insert()'], correct: 2, explanation: 'list.append(item) adds item to the end. list.insert(index, item) adds at a specific position.' },
        { question: 'What is the difference between a = b and a = b.copy() for lists?', options: ['No difference', 'a = b creates a new list; a = b.copy() creates a reference', 'a = b is a reference to the same list; a = b.copy() is an independent copy', '.copy() only works on strings'], correct: 2, explanation: 'Assignment (a = b) makes both variables point to the same list object — changing one changes the other. .copy() creates a shallow independent copy.' },
        { question: 'How do you get the number of items in a list?', options: ['list.count()', 'list.size()', 'len(list)', 'list.length'], correct: 2, explanation: 'len() is a built-in function that works on any sequence. len([1,2,3]) returns 3.' },
      ]
    },

    {
      id: 'b05', level: 'beginner', num: 5,
      title: 'Tuples and Sets',
      subtitle: 'Immutability, uniqueness, when to use each',
      duration: 40,
      content: `
        <h3>Tuples</h3>
        <p>Tuples are like lists but <strong>immutable</strong> — you can't change them after creation. Use tuples for fixed data: coordinates, RGB colours, database rows.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">tuples.py</span></div><pre>point = (<span class="c-num">3</span>, <span class="c-num">7</span>)
r, g, b = (<span class="c-num">255</span>, <span class="c-num">128</span>, <span class="c-num">0</span>)  <span class="c-comment"># unpacking</span>
<span class="c-fn">print</span>(r, g, b)             <span class="c-comment"># 255 128 0</span>

<span class="c-comment"># Tuples in functions (return multiple values)</span>
<span class="c-keyword">def</span> <span class="c-fn">min_max</span>(lst):
    <span class="c-keyword">return</span> <span class="c-fn">min</span>(lst), <span class="c-fn">max</span>(lst)
lo, hi = min_max([<span class="c-num">3</span>,<span class="c-num">1</span>,<span class="c-num">4</span>,<span class="c-num">1</span>,<span class="c-num">5</span>])
<span class="c-fn">print</span>(lo, hi)  <span class="c-comment"># 1 5</span></pre></div>
        <h3>Sets</h3>
        <p>Sets are <strong>unordered collections of unique items</strong>. Perfect for deduplication and membership testing. Use <code>{}</code> syntax (but <code>set()</code> for an empty set — <code>{}</code> creates an empty dict).</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">sets.py</span></div><pre>tags = {<span class="c-string">"python"</span>, <span class="c-string">"web"</span>, <span class="c-string">"python"</span>}
<span class="c-fn">print</span>(tags)  <span class="c-comment"># {'python', 'web'} — duplicates gone</span>

a = {<span class="c-num">1</span>, <span class="c-num">2</span>, <span class="c-num">3</span>}
b = {<span class="c-num">2</span>, <span class="c-num">3</span>, <span class="c-num">4</span>}
<span class="c-fn">print</span>(a | b)  <span class="c-comment"># union: {1,2,3,4}</span>
<span class="c-fn">print</span>(a & b)  <span class="c-comment"># intersection: {2,3}</span>
<span class="c-fn">print</span>(a - b)  <span class="c-comment"># difference: {1}</span></pre></div>`,
      starter: `# Tuples
coords = (10, 20, 30)
x, y, z = coords
print(f"x={x}, y={y}, z={z}")

# Sets — deduplication
words = ["cat", "dog", "cat", "bird", "dog", "fish"]
unique = set(words)
print(f"Unique animals: {len(unique)}")
print(unique)

# Set operations
evens = {2, 4, 6, 8, 10}
primes = {2, 3, 5, 7}
print("In both:", evens & primes)
print("In either:", evens | primes)`,
      solution: ['x=10, y=20, z=30', 'Unique animals: 4', 'In both: {2}'],
      quiz: [
        { question: 'What makes a tuple different from a list?', options: ['Tuples use {} brackets', 'Tuples are immutable (cannot be changed)', 'Tuples can only hold numbers', 'Tuples are faster to iterate'], correct: 1, explanation: 'Tuples are immutable — once created you cannot add, remove, or change items. This makes them safe for fixed data and usable as dict keys.' },
        { question: 'What does set([1,1,2,2,3]) produce?', options: ['{1, 1, 2, 2, 3}', '{1, 2, 3}', '[1, 2, 3]', 'Error'], correct: 1, explanation: 'Sets automatically remove duplicates. set([1,1,2,2,3]) produces {1, 2, 3}.' },
        { question: 'How do you create an empty set in Python?', options: ['{}', 'set()', 'empty_set()', '[]'], correct: 1, explanation: '{} creates an empty dict, not a set. Use set() to create an empty set.' },
      ]
    },

    {
      id: 'b06', level: 'beginner', num: 6,
      title: 'Dictionaries',
      subtitle: 'Key-value pairs, nested dicts, iteration',
      duration: 50,
      content: `
        <h3>What is a dictionary?</h3>
        <p>A dictionary maps <strong>keys to values</strong>. Keys must be immutable (strings, numbers, tuples). Values can be anything. Dicts are ordered (Python 3.7+) and mutable.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">dicts.py</span></div><pre>person = {<span class="c-string">"name"</span>: <span class="c-string">"Alice"</span>, <span class="c-string">"age"</span>: <span class="c-num">30</span>}
<span class="c-fn">print</span>(person[<span class="c-string">"name"</span>])           <span class="c-comment"># Alice</span>
person[<span class="c-string">"email"</span>] = <span class="c-string">"a@b.com"</span>    <span class="c-comment"># add key</span>
<span class="c-fn">print</span>(person.get(<span class="c-string">"phone"</span>, <span class="c-string">"N/A"</span>)) <span class="c-comment"># safe get</span></pre></div>
        <h3>Iterating</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">iteration.py</span></div><pre><span class="c-keyword">for</span> key <span class="c-keyword">in</span> person:
    <span class="c-fn">print</span>(key, person[key])

<span class="c-keyword">for</span> k, v <span class="c-keyword">in</span> person.items():
    <span class="c-fn">print</span>(<span class="c-string">f"</span>{k}<span class="c-string">: </span>{v}<span class="c-string">"</span>)

<span class="c-fn">print</span>(<span class="c-fn">list</span>(person.keys()))
<span class="c-fn">print</span>(<span class="c-fn">list</span>(person.values()))</pre></div>
        <div class="callout tip"><strong>.get(key, default):</strong> Use this instead of <code>dict[key]</code> when the key might not exist — it returns the default instead of raising a KeyError.</div>`,
      starter: `# Build a simple word frequency counter
text = "the cat sat on the mat the cat"
words = text.split()

freq = {}
for word in words:
    freq[word] = freq.get(word, 0) + 1

print("Word frequencies:")
for word, count in freq.items():
    print(f"  {word}: {count}")

print(f"Unique words: {len(freq)}")
print(f"Most 'the' appears: {freq['the']} times")`,
      solution: ['Word frequencies:', 'the: 3', 'cat: 2', 'Unique words: 5'],
      quiz: [
        { question: 'What does dict.get("key", "default") do when "key" is not in the dict?', options: ['Raises KeyError', 'Returns None', 'Returns "default"', 'Creates the key'], correct: 2, explanation: '.get() returns the second argument (default) if the key is missing. Without a default, it returns None. This avoids KeyError exceptions.' },
        { question: 'How do you iterate over both keys and values of a dict?', options: ['for k, v in dict.pairs()', 'for k, v in dict.items()', 'for k in dict.keys(), v in dict.values()', 'for k, v in dict:'], correct: 1, explanation: 'dict.items() returns key-value pairs as tuples. You can unpack them directly: for k, v in d.items().' },
        { question: 'Which is a valid dictionary key in Python?', options: ['[1, 2, 3]', '{"a": 1}', '(1, 2, 3)', 'All of the above'], correct: 2, explanation: 'Keys must be hashable (immutable). Tuples are immutable, so (1,2,3) is valid. Lists and dicts are mutable — they cannot be keys.' },
      ]
    },

    {
      id: 'b07', level: 'beginner', num: 7,
      title: 'Conditionals',
      subtitle: 'if / elif / else, comparisons, truthiness',
      duration: 40,
      content: `
        <h3>if / elif / else</h3>
        <p>Conditionals let your program make decisions. Python evaluates the condition and runs the first matching block.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">conditionals.py</span></div><pre>score = <span class="c-num">85</span>

<span class="c-keyword">if</span> score >= <span class="c-num">90</span>:
    <span class="c-fn">print</span>(<span class="c-string">"A"</span>)
<span class="c-keyword">elif</span> score >= <span class="c-num">80</span>:
    <span class="c-fn">print</span>(<span class="c-string">"B"</span>)
<span class="c-keyword">elif</span> score >= <span class="c-num">70</span>:
    <span class="c-fn">print</span>(<span class="c-string">"C"</span>)
<span class="c-keyword">else</span>:
    <span class="c-fn">print</span>(<span class="c-string">"F"</span>)</pre></div>
        <h3>Comparison and logical operators</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">operators.py</span></div><pre><span class="c-comment"># Comparison: == != > < >= <=</span>
<span class="c-fn">print</span>(<span class="c-num">5</span> == <span class="c-num">5</span>)    <span class="c-comment"># True</span>
<span class="c-fn">print</span>(<span class="c-num">5</span> != <span class="c-num">3</span>)    <span class="c-comment"># True</span>

<span class="c-comment"># Logical: and, or, not</span>
age = <span class="c-num">25</span>
<span class="c-keyword">if</span> age >= <span class="c-num">18</span> <span class="c-keyword">and</span> age < <span class="c-num">65</span>:
    <span class="c-fn">print</span>(<span class="c-string">"Working age"</span>)

<span class="c-comment"># Truthiness</span>
<span class="c-keyword">if</span> []:      <span class="c-fn">print</span>(<span class="c-string">"never"</span>)   <span class="c-comment"># empty list = False</span>
<span class="c-keyword">if</span> [<span class="c-num">1</span>]:    <span class="c-fn">print</span>(<span class="c-string">"truthy"</span>)  <span class="c-comment"># non-empty = True</span></pre></div>
        <div class="callout tip"><strong>Ternary expression:</strong> <code>x = "yes" if condition else "no"</code> — the Python equivalent of a one-line if/else.</div>`,
      starter: `# Grade calculator
def get_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    elif score >= 60:
        return "D"
    else:
        return "F"

scores = [95, 83, 71, 62, 45, 100, 59]
for s in scores:
    grade = get_grade(s)
    status = "Pass" if s >= 60 else "Fail"
    print(f"Score {s}: {grade} ({status})")`,
      solution: ['Score 95: A (Pass)', 'Score 45: F (Fail)', 'Score 100: A (Pass)'],
      quiz: [
        { question: 'What is the output of: x = 10; print("big" if x > 5 else "small")', options: ['"big"', '"small"', 'True', 'Error'], correct: 0, explanation: 'The ternary expression evaluates the condition (x > 5 is True) and returns "big". This is Python\'s one-line if/else.' },
        { question: 'Which values are "falsy" in Python?', options: ['0, "", [], None, False', 'Only False and None', 'Only 0 and ""', '0, False — but not empty lists'], correct: 0, explanation: 'Python falsy values: False, None, 0, 0.0, "", [], {}, set(). Everything else is truthy. This lets you write "if my_list:" instead of "if len(my_list) > 0:".' },
        { question: 'What does "elif" mean?', options: ['Else if — checks a new condition if the previous was False', 'Always runs after if', 'Only runs if all previous conditions were True', 'It is the same as else'], correct: 0, explanation: 'elif is "else if" — it only evaluates its condition if all previous if/elif conditions were False. Python checks them top-to-bottom and stops at the first True.' },
      ]
    },

    {
      id: 'b08', level: 'beginner', num: 8,
      title: 'Loops',
      subtitle: 'for, while, break, continue, enumerate, zip',
      duration: 55,
      content: `
        <h3>for loops</h3>
        <p>Python's <code>for</code> loop iterates over any sequence. Use <code>range()</code> for numeric loops.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">for_loops.py</span></div><pre><span class="c-keyword">for</span> i <span class="c-keyword">in</span> <span class="c-fn">range</span>(<span class="c-num">5</span>):
    <span class="c-fn">print</span>(i)  <span class="c-comment"># 0 1 2 3 4</span>

fruits = [<span class="c-string">"apple"</span>, <span class="c-string">"banana"</span>, <span class="c-string">"cherry"</span>]
<span class="c-keyword">for</span> i, fruit <span class="c-keyword">in</span> <span class="c-fn">enumerate</span>(fruits):
    <span class="c-fn">print</span>(<span class="c-string">f"</span>{i}<span class="c-string">: </span>{fruit}<span class="c-string">"</span>)

a = [<span class="c-num">1</span>, <span class="c-num">2</span>, <span class="c-num">3</span>]
b = [<span class="c-string">"x"</span>, <span class="c-string">"y"</span>, <span class="c-string">"z"</span>]
<span class="c-keyword">for</span> n, letter <span class="c-keyword">in</span> <span class="c-fn">zip</span>(a, b):
    <span class="c-fn">print</span>(n, letter)</pre></div>
        <h3>while loops and control</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">while_loop.py</span></div><pre>n = <span class="c-num">1</span>
<span class="c-keyword">while</span> n <= <span class="c-num">5</span>:
    <span class="c-keyword">if</span> n == <span class="c-num">3</span>:
        n += <span class="c-num">1</span>
        <span class="c-keyword">continue</span>  <span class="c-comment"># skip 3</span>
    <span class="c-fn">print</span>(n)
    n += <span class="c-num">1</span>

<span class="c-keyword">for</span> i <span class="c-keyword">in</span> <span class="c-fn">range</span>(<span class="c-num">100</span>):
    <span class="c-keyword">if</span> i == <span class="c-num">5</span>:
        <span class="c-keyword">break</span>  <span class="c-comment"># stop at 5</span>
    <span class="c-fn">print</span>(i)</pre></div>`,
      starter: `# FizzBuzz — classic loop exercise
for i in range(1, 21):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)`,
      solution: ['1', 'Fizz', 'Buzz', 'Fizz', 'FizzBuzz', '11'],
      quiz: [
        { question: 'What does enumerate(["a","b","c"]) produce?', options: ['[0,1,2]', 'Pairs of (index, value)', 'Just the values', 'A dict'], correct: 1, explanation: 'enumerate() yields (index, value) pairs. It\'s the Pythonic way to loop with an index instead of using range(len(list)).' },
        { question: 'What does "break" do inside a loop?', options: ['Skips the current iteration', 'Stops the entire loop', 'Restarts the loop', 'Raises an error'], correct: 1, explanation: 'break exits the loop immediately. continue skips to the next iteration. break is used to stop searching once you\'ve found what you need.' },
        { question: 'What is range(2, 10, 3)?', options: ['[2, 5, 8]', '[2, 3, 4, 5, 6, 7, 8, 9, 10]', '[2, 4, 6, 8]', '[3, 6, 9]'], correct: 0, explanation: 'range(start, stop, step) — starts at 2, increments by 3, stops before 10. So: 2, 5, 8.' },
      ]
    },

    {
      id: 'b09', level: 'beginner', num: 9,
      title: 'Functions',
      subtitle: 'def, arguments, return values, *args, **kwargs',
      duration: 60,
      content: `
        <h3>Defining functions</h3>
        <p>Functions are reusable blocks of code. Use <code>def</code> to define, call by name with arguments.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">functions.py</span></div><pre><span class="c-keyword">def</span> <span class="c-fn">greet</span>(name, greeting=<span class="c-string">"Hello"</span>):
    <span class="c-string">"""Greet a person. greeting has a default."""</span>
    <span class="c-keyword">return</span> <span class="c-string">f"</span>{greeting}<span class="c-string">, </span>{name}<span class="c-string">!"</span>

<span class="c-fn">print</span>(<span class="c-fn">greet</span>(<span class="c-string">"Alice"</span>))         <span class="c-comment"># Hello, Alice!</span>
<span class="c-fn">print</span>(<span class="c-fn">greet</span>(<span class="c-string">"Bob"</span>, <span class="c-string">"Hi"</span>))    <span class="c-comment"># Hi, Bob!</span>
<span class="c-fn">print</span>(<span class="c-fn">greet</span>(greeting=<span class="c-string">"Hey"</span>, name=<span class="c-string">"Carol"</span>))</pre></div>
        <h3>*args and **kwargs</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">args.py</span></div><pre><span class="c-keyword">def</span> <span class="c-fn">total</span>(*numbers):         <span class="c-comment"># any number of args</span>
    <span class="c-keyword">return</span> <span class="c-fn">sum</span>(numbers)

<span class="c-fn">print</span>(<span class="c-fn">total</span>(<span class="c-num">1</span>, <span class="c-num">2</span>, <span class="c-num">3</span>))       <span class="c-comment"># 6</span>
<span class="c-fn">print</span>(<span class="c-fn">total</span>(<span class="c-num">10</span>, <span class="c-num">20</span>))        <span class="c-comment"># 30</span>

<span class="c-keyword">def</span> <span class="c-fn">show_info</span>(**details):    <span class="c-comment"># keyword args as dict</span>
    <span class="c-keyword">for</span> k, v <span class="c-keyword">in</span> details.items():
        <span class="c-fn">print</span>(<span class="c-string">f"</span>{k}<span class="c-string">: </span>{v}<span class="c-string">"</span>)

<span class="c-fn">show_info</span>(name=<span class="c-string">"Alice"</span>, age=<span class="c-num">30</span>)</pre></div>
        <div class="callout tip"><strong>Docstrings:</strong> The triple-quoted string right after <code>def</code> is a docstring. Access it with <code>func.__doc__</code>. Write them — your future self will thank you.</div>`,
      starter: `# Build a simple calculator
def add(a, b): return a + b
def subtract(a, b): return a - b
def multiply(a, b): return a * b
def divide(a, b):
    if b == 0:
        return "Error: division by zero"
    return a / b

# Test all operations
print(add(10, 5))        # 15
print(subtract(10, 5))   # 5
print(multiply(10, 5))   # 50
print(divide(10, 5))     # 2.0
print(divide(10, 0))     # Error

# Function with *args
def sum_all(*nums):
    return sum(nums)

print(sum_all(1, 2, 3, 4, 5))  # 15`,
      solution: ['15', '5', '50', '2.0', 'Error: division by zero', '15'],
      quiz: [
        { question: 'What does *args allow a function to accept?', options: ['Only keyword arguments', 'Any number of positional arguments as a tuple', 'A list as the only argument', 'Arguments in any order'], correct: 1, explanation: '*args collects any number of positional arguments into a tuple. def f(*args): print(args) — call with f(1,2,3) gives (1,2,3).' },
        { question: 'What does a function return if it has no return statement?', options: ['0', 'False', 'None', 'An empty string'], correct: 2, explanation: 'In Python, every function returns None by default if no return statement is reached. This is different from many languages.' },
        { question: 'What is a default parameter?', options: ['A parameter that must always be provided', 'A parameter with a pre-set value used when no argument is passed', 'The first parameter of any function', 'A global variable used in a function'], correct: 1, explanation: 'def greet(name, greeting="Hello") — greeting has a default of "Hello". Callers can omit it or override it.' },
      ]
    },

    {
      id: 'b10', level: 'beginner', num: 10,
      title: 'Scope',
      subtitle: 'LEGB rule, global, nonlocal, closures intro',
      duration: 45,
      content: `
        <h3>The LEGB rule</h3>
        <p>Python looks up variable names in this order: <strong>L</strong>ocal → <strong>E</strong>nclosing → <strong>G</strong>lobal → <strong>B</strong>uilt-in.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">scope.py</span></div><pre>x = <span class="c-string">"global"</span>

<span class="c-keyword">def</span> <span class="c-fn">outer</span>():
    x = <span class="c-string">"enclosing"</span>
    <span class="c-keyword">def</span> <span class="c-fn">inner</span>():
        x = <span class="c-string">"local"</span>
        <span class="c-fn">print</span>(x)  <span class="c-comment"># local</span>
    inner()
    <span class="c-fn">print</span>(x)      <span class="c-comment"># enclosing</span>

outer()
<span class="c-fn">print</span>(x)          <span class="c-comment"># global</span></pre></div>
        <h3>global and nonlocal</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">global_nonlocal.py</span></div><pre>count = <span class="c-num">0</span>

<span class="c-keyword">def</span> <span class="c-fn">increment</span>():
    <span class="c-keyword">global</span> count  <span class="c-comment"># modify the global</span>
    count += <span class="c-num">1</span>

increment()
increment()
<span class="c-fn">print</span>(count)  <span class="c-comment"># 2</span></pre></div>
        <div class="callout warning"><strong>Avoid global:</strong> Functions that modify global state are hard to test and debug. Prefer passing values as arguments and returning results.</div>`,
      starter: `# Demonstrate scope
x = "I am global"

def show_scope():
    x = "I am local"
    print(x)  # local wins

show_scope()
print(x)  # global unchanged

# Closure example
def make_counter():
    count = 0
    def increment():
        nonlocal count
        count += 1
        return count
    return increment

counter = make_counter()
print(counter())  # 1
print(counter())  # 2
print(counter())  # 3`,
      solution: ['I am local', 'I am global', '1', '2', '3'],
      quiz: [
        { question: 'What does LEGB stand for?', options: ['List, Element, Group, Binary', 'Local, Enclosing, Global, Built-in', 'Loop, Exception, Generator, Boolean', 'Lambda, Exec, Get, Bind'], correct: 1, explanation: 'LEGB is Python\'s variable lookup order: Local (inside the function), Enclosing (outer function), Global (module level), Built-in (Python builtins like print).' },
        { question: 'When do you need the "global" keyword?', options: ['To read a global variable inside a function', 'To modify a global variable from inside a function', 'Always when using global variables', 'When defining a function at module level'], correct: 1, explanation: 'You can read globals freely. But to assign to a global inside a function, you must declare "global varname" first — otherwise Python creates a new local variable.' },
        { question: 'What is a closure?', options: ['A function that has no parameters', 'An inner function that captures variables from its enclosing scope', 'A function that calls itself', 'A way to close a file'], correct: 1, explanation: 'A closure is an inner function that "closes over" variables from its enclosing function. Even after the outer function returns, the inner function retains access to those variables.' },
      ]
    },

    {
      id: 'b11', level: 'beginner', num: 11,
      title: 'Error Handling',
      subtitle: 'try / except / finally, raising exceptions',
      duration: 50,
      content: `
        <h3>try / except</h3>
        <p>Wrap risky code in <code>try</code>. Python jumps to <code>except</code> if an error occurs — the program doesn't crash.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">errors.py</span></div><pre><span class="c-keyword">try</span>:
    result = <span class="c-num">10</span> / <span class="c-num">0</span>
<span class="c-keyword">except</span> ZeroDivisionError:
    <span class="c-fn">print</span>(<span class="c-string">"Can't divide by zero!"</span>)
<span class="c-keyword">except</span> (TypeError, ValueError) <span class="c-keyword">as</span> e:
    <span class="c-fn">print</span>(<span class="c-string">f"Type or value error: </span>{e}<span class="c-string">"</span>)
<span class="c-keyword">else</span>:
    <span class="c-fn">print</span>(<span class="c-string">"No error occurred"</span>)
<span class="c-keyword">finally</span>:
    <span class="c-fn">print</span>(<span class="c-string">"Always runs"</span>)</pre></div>
        <h3>Raising exceptions</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">raising.py</span></div><pre><span class="c-keyword">def</span> <span class="c-fn">set_age</span>(age):
    <span class="c-keyword">if</span> age < <span class="c-num">0</span>:
        <span class="c-keyword">raise</span> ValueError(<span class="c-string">f"Age can't be negative: </span>{age}<span class="c-string">"</span>)
    <span class="c-keyword">return</span> age

<span class="c-keyword">try</span>:
    <span class="c-fn">set_age</span>(-<span class="c-num">5</span>)
<span class="c-keyword">except</span> ValueError <span class="c-keyword">as</span> e:
    <span class="c-fn">print</span>(e)</pre></div>`,
      starter: `def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        return "Error: division by zero"
    except TypeError:
        return "Error: invalid types"
    else:
        return result
    finally:
        print(f"Attempted: {a} / {b}")

print(safe_divide(10, 2))   # 5.0
print(safe_divide(10, 0))   # Error
print(safe_divide("a", 2))  # TypeError`,
      solution: ['Attempted: 10 / 2', '5.0', 'Attempted: 10 / 0', 'Error: division by zero'],
      quiz: [
        { question: 'When does the "finally" block run?', options: ['Only when an exception occurs', 'Only when no exception occurs', 'Always, regardless of whether an exception occurred', 'Only when the function returns normally'], correct: 2, explanation: '"finally" always runs — whether the try block succeeded, raised an exception, or even if there was a return statement. Use it for cleanup code like closing files.' },
        { question: 'What is the correct way to catch multiple exception types?', options: ['except Error1, Error2:', 'except (Error1, Error2):', 'except Error1 or Error2:', 'catch (Error1, Error2):'], correct: 1, explanation: 'Use a tuple: except (TypeError, ValueError). You can also use "as e" to capture the exception object: except (TypeError, ValueError) as e.' },
        { question: 'What does "raise" do?', options: ['Catches an exception', 'Ignores an exception', 'Throws a new exception or re-raises the current one', 'Defines a new exception class'], correct: 2, explanation: '"raise ExceptionType(message)" throws an exception. Plain "raise" inside an except block re-raises the current exception. Use raise to enforce preconditions.' },
      ]
    },

    {
      id: 'b12', level: 'beginner', num: 12,
      title: 'Working with Files',
      subtitle: 'open(), read, write, append, context managers',
      duration: 55,
      content: `
        <h3>Reading files</h3>
        <p>Use <code>open()</code> with a <strong>context manager</strong> (<code>with</code>) — it automatically closes the file even if an error occurs.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">reading.py</span></div><pre><span class="c-comment"># Read entire file</span>
<span class="c-keyword">with</span> <span class="c-fn">open</span>(<span class="c-string">"notes.txt"</span>, <span class="c-string">"r"</span>) <span class="c-keyword">as</span> f:
    content = f.read()

<span class="c-comment"># Read line by line (memory-efficient)</span>
<span class="c-keyword">with</span> <span class="c-fn">open</span>(<span class="c-string">"notes.txt"</span>) <span class="c-keyword">as</span> f:
    <span class="c-keyword">for</span> line <span class="c-keyword">in</span> f:
        <span class="c-fn">print</span>(line.strip())</pre></div>
        <h3>Writing and appending</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">writing.py</span></div><pre><span class="c-comment"># "w" overwrites; "a" appends</span>
<span class="c-keyword">with</span> <span class="c-fn">open</span>(<span class="c-string">"log.txt"</span>, <span class="c-string">"w"</span>) <span class="c-keyword">as</span> f:
    f.write(<span class="c-string">"First line\n"</span>)

<span class="c-keyword">with</span> <span class="c-fn">open</span>(<span class="c-string">"log.txt"</span>, <span class="c-string">"a"</span>) <span class="c-keyword">as</span> f:
    f.write(<span class="c-string">"Second line\n"</span>)</pre></div>
        <div class="callout tip"><strong>Modes:</strong> "r" = read (default), "w" = write (truncates), "a" = append, "b" = binary mode (e.g. "rb"), "x" = exclusive create (error if exists).</div>`,
      starter: `# Simulated file operations (in-memory for browser demo)
import io

# Write to an in-memory "file"
buffer = io.StringIO()
lines = ["Python is great", "Files store data", "Context managers are safe"]

for line in lines:
    buffer.write(line + "\\n")

# Read it back
buffer.seek(0)
content = buffer.read()
print("File contents:")
print(content)

# Word count simulation
words = content.split()
print(f"Total words: {len(words)}")
print(f"Total lines: {len(lines)}")`,
      solution: ['File contents:', 'Python is great', 'Total words: 12', 'Total lines: 3'],
      quiz: [
        { question: 'Why use "with open(...) as f:" instead of just open()?', options: ['It is faster', 'It automatically closes the file, even if an exception occurs', 'It is the only way to open files in Python 3', 'It allows reading and writing at the same time'], correct: 1, explanation: 'The "with" statement is a context manager. It calls file.close() automatically when the block exits, even if an exception is raised. Always prefer it.' },
        { question: 'What does open("file.txt", "w") do if the file already exists?', options: ['Raises FileExistsError', 'Appends to the existing content', 'Overwrites (truncates) the file', 'Opens in read-only mode'], correct: 2, explanation: '"w" mode truncates the file to zero length before writing. Use "a" to append, or "x" to fail if the file already exists.' },
        { question: 'How do you read a file line by line without loading it all into memory?', options: ['f.read().split("\\n")', 'for line in f:', 'f.readline() in a while loop only', 'f.readlines()'], correct: 1, explanation: '"for line in f:" iterates the file object directly, reading one line at a time. This is memory-efficient for large files. f.readlines() reads all lines into a list at once.' },
      ]
    },

    {
      id: 'b13', level: 'beginner', num: 13,
      title: 'Modules and Imports',
      subtitle: 'import, from/import, stdlib: math, random, os',
      duration: 45,
      content: `
        <h3>Importing modules</h3>
        <p>Modules are Python files you can import. The standard library has hundreds of modules ready to use — no install needed.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">imports.py</span></div><pre><span class="c-keyword">import</span> math
<span class="c-fn">print</span>(math.sqrt(<span class="c-num">16</span>))    <span class="c-comment"># 4.0</span>
<span class="c-fn">print</span>(math.pi)          <span class="c-comment"># 3.14159...</span>

<span class="c-keyword">from</span> math <span class="c-keyword">import</span> ceil, floor
<span class="c-fn">print</span>(<span class="c-fn">ceil</span>(<span class="c-num">4.2</span>))         <span class="c-comment"># 5</span>
<span class="c-fn">print</span>(<span class="c-fn">floor</span>(<span class="c-num">4.9</span>))        <span class="c-comment"># 4</span>

<span class="c-keyword">import</span> random
<span class="c-fn">print</span>(random.randint(<span class="c-num">1</span>, <span class="c-num">6</span>))  <span class="c-comment"># random die roll</span>
<span class="c-fn">print</span>(random.choice([<span class="c-string">"a"</span>, <span class="c-string">"b"</span>, <span class="c-string">"c"</span>]))</pre></div>
        <h3>os module</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">os_demo.py</span></div><pre><span class="c-keyword">import</span> os
<span class="c-fn">print</span>(os.getcwd())             <span class="c-comment"># current directory</span>
<span class="c-fn">print</span>(os.path.join(<span class="c-string">"a"</span>, <span class="c-string">"b"</span>, <span class="c-string">"c"</span>)) <span class="c-comment"># a/b/c</span>
<span class="c-fn">print</span>(os.path.exists(<span class="c-string">"file.txt"</span>))</pre></div>`,
      starter: `import math
import random

# Math operations
print(f"sqrt(144) = {math.sqrt(144)}")
print(f"pi = {math.pi:.4f}")
print(f"ceil(4.1) = {math.ceil(4.1)}")
print(f"floor(4.9) = {math.floor(4.9)}")

# Simulate a dice roll 5 times
random.seed(42)  # fixed seed for reproducibility
rolls = [random.randint(1, 6) for _ in range(5)]
print(f"Dice rolls: {rolls}")
print(f"Average: {sum(rolls)/len(rolls):.1f}")`,
      solution: ['sqrt(144) = 12.0', 'pi = 3.1416', 'ceil(4.1) = 5', 'floor(4.9) = 4', 'Dice rolls:'],
      quiz: [
        { question: 'What is the difference between "import math" and "from math import sqrt"?', options: ['No difference', '"import math" requires math.sqrt(); "from math import sqrt" lets you call sqrt() directly', '"from math import" is deprecated', '"import math" imports everything'], correct: 1, explanation: '"import math" gives you the whole module — access functions via math.sqrt(). "from math import sqrt" imports just sqrt into your namespace — call it directly.' },
        { question: 'Which module would you use to generate a random number?', options: ['math', 'random', 'numbers', 'rand'], correct: 1, explanation: 'The "random" module provides random.randint(), random.random(), random.choice(), random.shuffle(), etc.' },
        { question: 'What does "import os" let you do?', options: ['Install operating systems', 'Interact with the file system, environment variables, and processes', 'Create graphical interfaces', 'Manage Python packages'], correct: 1, explanation: '"os" provides file system operations (listdir, getcwd, makedirs), path manipulation (os.path.join), and environment variables (os.environ).' },
      ]
    },

    {
      id: 'b14', level: 'beginner', num: 14,
      title: 'Input and Output',
      subtitle: 'input(), print formatting, sys.stdin',
      duration: 35,
      content: `
        <h3>Collecting user input</h3>
        <p><code>input()</code> always returns a <strong>string</strong>. Remember to convert it if you need a number.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">input_demo.py</span></div><pre><span class="c-comment"># Always returns str — convert as needed</span>
name = <span class="c-fn">input</span>(<span class="c-string">"Your name: "</span>)
age  = <span class="c-fn">int</span>(<span class="c-fn">input</span>(<span class="c-string">"Your age: "</span>))
<span class="c-fn">print</span>(<span class="c-string">f"Hello </span>{name}<span class="c-string">, you are </span>{age}<span class="c-string"> years old"</span>)</pre></div>
        <h3>print() formatting</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">print_fmt.py</span></div><pre><span class="c-fn">print</span>(<span class="c-num">1</span>, <span class="c-num">2</span>, <span class="c-num">3</span>, sep=<span class="c-string">"-"</span>)         <span class="c-comment"># 1-2-3</span>
<span class="c-fn">print</span>(<span class="c-string">"Hello"</span>, end=<span class="c-string">" "</span>)
<span class="c-fn">print</span>(<span class="c-string">"World"</span>)                <span class="c-comment"># Hello World</span>
<span class="c-fn">print</span>(<span class="c-string">f"</span>{<span class="c-num">3.14159</span>:.2f}<span class="c-string">"</span>)         <span class="c-comment"># 3.14</span>
<span class="c-fn">print</span>(<span class="c-string">f"</span>{<span class="c-num">1000000</span>:,}<span class="c-string">"</span>)           <span class="c-comment"># 1,000,000</span>
<span class="c-fn">print</span>(<span class="c-string">f"</span>{<span class="c-num">0.1234</span>:.1%}<span class="c-string">"</span>)          <span class="c-comment"># 12.3%</span></pre></div>`,
      starter: `# print() formatting options
print(1, 2, 3, sep=" | ")       # custom separator
print("A", "B", "C", sep="-")

# f-string format specifiers
pi = 3.14159265
print(f"Pi: {pi:.2f}")          # 2 decimal places
print(f"Pi: {pi:.4f}")          # 4 decimal places

big = 1234567
print(f"Formatted: {big:,}")    # thousands separator

ratio = 0.7523
print(f"Ratio: {ratio:.1%}")    # percentage

# Alignment
for item, price in [("Apple", 1.2), ("Banana", 0.5), ("Cherry", 3.99)]:
    print(f"{item:<10} \${price:>6.2f}")`,
      solution: ['1 | 2 | 3', 'Pi: 3.14', 'Formatted: 1,234,567', 'Apple      $  1.20'],
      quiz: [
        { question: 'What type does input() always return?', options: ['int', 'float', 'str', 'The type depends on what the user types'], correct: 2, explanation: 'input() always returns a string. If you need a number, you must convert: int(input("Enter number: ")).' },
        { question: 'What does print(1, 2, 3, sep="-") output?', options: ['1 2 3', '123', '1-2-3', '1, 2, 3'], correct: 2, explanation: 'The sep parameter defines what is placed between items. Default is a space. sep="-" produces "1-2-3".' },
        { question: 'What does f"{3.14159:.2f}" produce?', options: ['"3.14"', '"3.1"', '"3.14159"', '"3.00"'], correct: 0, explanation: ':.2f formats a float to 2 decimal places. 3.14159 rounded to 2 places is 3.14.' },
      ]
    },

    {
      id: 'b15', level: 'beginner', num: 15,
      title: 'Beginner Project: Contact Book',
      subtitle: 'CLI app using all beginner concepts',
      duration: 90,
      content: `
        <h3>Putting it all together</h3>
        <p>This project builds a command-line contact book that ties together variables, lists, dicts, functions, loops, and file I/O. It's intentionally simple — the goal is clean, readable code.</p>
        <div class="callout tip"><strong>What you'll practise:</strong> Dict manipulation, function design, loops, input validation, and f-string formatting.</div>
        <h3>The design</h3>
        <p>Contacts are stored in a dictionary where the key is the name and the value is a dict of details. We expose five functions: add, view, search, delete, list all.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">architecture.py</span></div><pre><span class="c-comment"># Data structure</span>
contacts = {
    <span class="c-string">"Alice"</span>: {<span class="c-string">"phone"</span>: <span class="c-string">"555-0101"</span>, <span class="c-string">"email"</span>: <span class="c-string">"a@b.com"</span>},
}

<span class="c-comment"># Core operations</span>
<span class="c-keyword">def</span> <span class="c-fn">add_contact</span>(contacts, name, phone, email): ...
<span class="c-keyword">def</span> <span class="c-fn">find_contact</span>(contacts, name): ...
<span class="c-keyword">def</span> <span class="c-fn">delete_contact</span>(contacts, name): ...
<span class="c-keyword">def</span> <span class="c-fn">list_contacts</span>(contacts): ...</pre></div>`,
      starter: `# Contact Book — Beginner Project

contacts = {}

def add_contact(name, phone, email=""):
    contacts[name] = {"phone": phone, "email": email}
    print(f"Added: {name}")

def find_contact(name):
    if name in contacts:
        c = contacts[name]
        print(f"Name:  {name}")
        print(f"Phone: {c['phone']}")
        print(f"Email: {c.get('email', 'N/A')}")
    else:
        print(f"Not found: {name}")

def delete_contact(name):
    if name in contacts:
        del contacts[name]
        print(f"Deleted: {name}")
    else:
        print(f"Not found: {name}")

def list_all():
    if not contacts:
        print("No contacts.")
        return
    print(f"{'Name':<15} {'Phone':<15} {'Email'}")
    print("-" * 45)
    for name, info in sorted(contacts.items()):
        print(f"{name:<15} {info['phone']:<15} {info.get('email','')}")

# Demo
add_contact("Alice", "555-0101", "alice@example.com")
add_contact("Bob", "555-0202", "bob@example.com")
add_contact("Charlie", "555-0303")
list_all()
print()
find_contact("Alice")
print()
delete_contact("Bob")
list_all()`,
      solution: ['Added: Alice', 'Added: Bob', 'Name           Phone', 'alice@example.com', 'Deleted: Bob'],
      quiz: [
        { question: 'In the contact book, why use a dict-of-dicts instead of a list of dicts?', options: ['Dicts are faster than lists', 'You can look up a contact by name in O(1) instead of scanning the whole list', 'Lists cannot store dicts', 'Dicts use less memory'], correct: 1, explanation: 'Dict lookup by key is O(1). If contacts were a list, finding "Alice" would require scanning every item — O(n). For lookup-heavy workloads, dicts are the right structure.' },
        { question: 'What does "sorted(contacts.items())" do?', options: ['Sorts contacts by value', 'Returns items sorted by key (name) alphabetically', 'Sorts in reverse order', 'Raises a TypeError'], correct: 1, explanation: 'sorted() on dict.items() sorts by key by default. Contacts will appear alphabetically by name.' },
        { question: 'Why check "if name in contacts" before deleting?', options: ['del raises NameError if key missing', 'del raises KeyError if key is missing', 'It makes the code run faster', 'Python requires it'], correct: 1, explanation: 'del dict[key] raises KeyError if the key does not exist. Always check first, or use dict.pop(key, None) which returns None instead of raising.' },
      ]
    },

  ],

  /* ═══════════════════════════════════════════════════════
     INTERMEDIATE — 15 lessons
  ═══════════════════════════════════════════════════════ */
  intermediate: [

    {
      id: 'i01', level: 'intermediate', num: 1,
      title: 'List Comprehensions',
      subtitle: 'Inline loops, conditionals, generator expressions',
      duration: 50,
      content: `
        <h3>List comprehensions</h3>
        <p>A list comprehension is a concise way to create a list. It combines a <code>for</code> loop and an optional <code>if</code> filter into a single expression.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">comprehensions.py</span></div><pre><span class="c-comment"># Traditional loop</span>
squares = []
<span class="c-keyword">for</span> i <span class="c-keyword">in</span> <span class="c-fn">range</span>(<span class="c-num">10</span>):
    squares.append(i ** <span class="c-num">2</span>)

<span class="c-comment"># Comprehension — same result</span>
squares = [i ** <span class="c-num">2</span> <span class="c-keyword">for</span> i <span class="c-keyword">in</span> <span class="c-fn">range</span>(<span class="c-num">10</span>)]

<span class="c-comment"># With filter</span>
evens = [i <span class="c-keyword">for</span> i <span class="c-keyword">in</span> <span class="c-fn">range</span>(<span class="c-num">20</span>) <span class="c-keyword">if</span> i % <span class="c-num">2</span> == <span class="c-num">0</span>]

<span class="c-comment"># Dict comprehension</span>
word_lengths = {w: <span class="c-fn">len</span>(w) <span class="c-keyword">for</span> w <span class="c-keyword">in</span> [<span class="c-string">"hello"</span>, <span class="c-string">"world"</span>]}</pre></div>
        <h3>Generator expressions</h3>
        <p>Replace <code>[]</code> with <code>()</code> to get a generator — it yields items lazily instead of building the whole list in memory.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">generators.py</span></div><pre><span class="c-comment"># Sum without building a list</span>
total = <span class="c-fn">sum</span>(i ** <span class="c-num">2</span> <span class="c-keyword">for</span> i <span class="c-keyword">in</span> <span class="c-fn">range</span>(<span class="c-num">1000000</span>))
<span class="c-fn">print</span>(total)  <span class="c-comment"># memory-efficient</span></pre></div>`,
      starter: `# Transform data with comprehensions
numbers = range(1, 21)

# 1. Squares of all numbers
squares = [n**2 for n in numbers]
print("Squares:", squares[:5], "...")

# 2. Only odd squares
odd_squares = [n**2 for n in numbers if n % 2 != 0]
print("Odd squares:", odd_squares)

# 3. Dict: number -> "even" or "odd"
parity = {n: ("even" if n % 2 == 0 else "odd") for n in range(1, 8)}
print("Parity:", parity)

# 4. Flatten a nested list
matrix = [[1,2,3],[4,5,6],[7,8,9]]
flat = [n for row in matrix for n in row]
print("Flat:", flat)`,
      solution: ['Squares: [1, 4, 9, 16, 25]', 'Odd squares: [1, 9, 25', 'Parity: {1:', 'Flat: [1, 2, 3, 4, 5, 6, 7, 8, 9]'],
      quiz: [
        { question: 'What does [x*2 for x in range(5)] produce?', options: ['[0, 2, 4, 6, 8]', '[2, 4, 6, 8, 10]', '[1, 2, 3, 4, 5]', '[0, 1, 2, 3, 4]'], correct: 0, explanation: 'range(5) is 0,1,2,3,4. Multiplied by 2: 0,2,4,6,8.' },
        { question: 'What is the memory advantage of a generator expression over a list comprehension?', options: ['There is no difference', 'Generators compute values lazily — one at a time instead of all at once', 'Generators are always faster', 'Generators can only be used with sum()'], correct: 1, explanation: 'A list comprehension builds the full list in memory. A generator expression yields one item at a time — crucial for large datasets.' },
        { question: 'How do you write a dict comprehension?', options: ['{[k: v for k, v in pairs]}', '{k: v for k, v in pairs}', 'dict[k: v for k, v in pairs]', '(k: v for k, v in pairs)'], correct: 1, explanation: 'Dict comprehensions use curly braces with a colon: {key_expr: value_expr for item in iterable}.' },
      ]
    },

    {
      id: 'i02', level: 'intermediate', num: 2,
      title: 'Lambda, map, filter, reduce',
      subtitle: 'Higher-order functions and functional patterns',
      duration: 45,
      content: `
        <h3>Lambda functions</h3>
        <p>A lambda is a small anonymous function — useful when you need a simple function as an argument.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">lambda.py</span></div><pre>square = <span class="c-keyword">lambda</span> x: x ** <span class="c-num">2</span>
<span class="c-fn">print</span>(square(<span class="c-num">5</span>))   <span class="c-comment"># 25</span>

<span class="c-comment"># Sort by second element</span>
pairs = [(<span class="c-num">1</span>, <span class="c-string">'b'</span>), (<span class="c-num">3</span>, <span class="c-string">'a'</span>), (<span class="c-num">2</span>, <span class="c-string">'c'</span>)]
pairs.sort(key=<span class="c-keyword">lambda</span> p: p[<span class="c-num">1</span>])
<span class="c-fn">print</span>(pairs)</pre></div>
        <h3>map, filter, reduce</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">functional.py</span></div><pre><span class="c-keyword">from</span> functools <span class="c-keyword">import</span> reduce

nums = [<span class="c-num">1</span>, <span class="c-num">2</span>, <span class="c-num">3</span>, <span class="c-num">4</span>, <span class="c-num">5</span>]
squares = <span class="c-fn">list</span>(<span class="c-fn">map</span>(<span class="c-keyword">lambda</span> x: x**<span class="c-num">2</span>, nums))
evens   = <span class="c-fn">list</span>(<span class="c-fn">filter</span>(<span class="c-keyword">lambda</span> x: x%<span class="c-num">2</span>==<span class="c-num">0</span>, nums))
product = reduce(<span class="c-keyword">lambda</span> a, b: a * b, nums)

<span class="c-fn">print</span>(squares)  <span class="c-comment"># [1, 4, 9, 16, 25]</span>
<span class="c-fn">print</span>(evens)    <span class="c-comment"># [2, 4]</span>
<span class="c-fn">print</span>(product)  <span class="c-comment"># 120</span></pre></div>`,
      starter: `from functools import reduce

data = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5]

# map: square each number
squared = list(map(lambda x: x**2, data))
print("Squared:", squared)

# filter: keep only > 4
large = list(filter(lambda x: x > 4, data))
print("Greater than 4:", large)

# reduce: product of all
product = reduce(lambda a, b: a * b, data)
print("Product:", product)

# Sort strings by length using lambda
words = ["banana", "fig", "apple", "kiwi", "strawberry"]
sorted_words = sorted(words, key=lambda w: len(w))
print("By length:", sorted_words)`,
      solution: ['Squared: [9, 1, 16', 'Greater than 4: [5, 9, 6, 5, 5]', 'Product:', 'By length: [\'fig\', \'kiwi\''],
      quiz: [
        { question: 'What does map(func, iterable) return?', options: ['A list', 'A map object (lazy iterator)', 'A dict', 'A tuple'], correct: 1, explanation: 'map() returns a map object — a lazy iterator. Wrap it in list() to get a list. This is intentional: it saves memory when chaining operations.' },
        { question: 'When should you prefer a list comprehension over map/filter?', options: ['Always — comprehensions are always faster', 'When readability matters; comprehensions are generally more Pythonic', 'Never — map is always better', 'Only when working with strings'], correct: 1, explanation: 'Guido himself recommends comprehensions over map/filter in most cases. [x**2 for x in nums] is more readable than list(map(lambda x: x**2, nums)).' },
        { question: 'What does reduce(lambda a, b: a + b, [1,2,3,4]) return?', options: ['[1, 3, 6, 10]', '10', '24', '[3, 7]'], correct: 1, explanation: 'reduce applies the function cumulatively: ((1+2)+3)+4 = 10. It reduces the iterable to a single value.' },
      ]
    },

    {
      id: 'i03', level: 'intermediate', num: 3,
      title: 'Decorators',
      subtitle: 'Writing, stacking, functools.wraps',
      duration: 60,
      content: `
        <h3>What is a decorator?</h3>
        <p>A decorator is a function that wraps another function to add behaviour without modifying the original code. The <code>@</code> syntax is just shorthand.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">decorator.py</span></div><pre><span class="c-keyword">import</span> functools

<span class="c-keyword">def</span> <span class="c-fn">log_call</span>(func):
    @functools.wraps(func)  <span class="c-comment"># preserves __name__, __doc__</span>
    <span class="c-keyword">def</span> <span class="c-fn">wrapper</span>(*args, **kwargs):
        <span class="c-fn">print</span>(<span class="c-string">f"Calling </span>{func.__name__}<span class="c-string">"</span>)
        result = func(*args, **kwargs)
        <span class="c-fn">print</span>(<span class="c-string">f"Done"</span>)
        <span class="c-keyword">return</span> result
    <span class="c-keyword">return</span> wrapper

@log_call
<span class="c-keyword">def</span> <span class="c-fn">add</span>(a, b):
    <span class="c-keyword">return</span> a + b

<span class="c-fn">print</span>(<span class="c-fn">add</span>(<span class="c-num">2</span>, <span class="c-num">3</span>))</pre></div>
        <div class="callout tip"><strong>functools.wraps:</strong> Always use it. Without it, your wrapper function steals the wrapped function's <code>__name__</code> and <code>__doc__</code>, which breaks debugging and docstring tools.</div>`,
      starter: `import functools
import time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {(end-start)*1000:.2f}ms")
        return result
    return wrapper

def repeat(n):
    """Decorator factory: run function n times"""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(n):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@timer
def slow_sum(n):
    return sum(range(n))

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

print(slow_sum(100000))
greet("Alice")`,
      solution: ['slow_sum took', 'Hello, Alice!', 'Hello, Alice!', 'Hello, Alice!'],
      quiz: [
        { question: 'What does @decorator syntax do?', options: ['Imports a module', 'Is equivalent to: func = decorator(func)', 'Calls the function immediately', 'Creates a class method'], correct: 1, explanation: '@my_decorator above def f(): ... is exactly equivalent to writing f = my_decorator(f) after the function definition. The @ is just syntactic sugar.' },
        { question: 'Why use @functools.wraps(func) inside a decorator?', options: ['It makes the decorator run faster', 'It preserves the original function\'s __name__, __doc__, etc.', 'It is required for decorators to work', 'It copies the function\'s arguments'], correct: 1, explanation: 'Without wraps, your wrapper replaces the original function\'s metadata. wraps(func) copies __name__, __doc__, __module__ to the wrapper so debugging and introspection still work.' },
        { question: 'What is a decorator factory?', options: ['A function that creates classes', 'A decorator that takes arguments — it is a function that returns a decorator', 'A built-in Python feature', 'A way to decorate multiple functions at once'], correct: 1, explanation: '@repeat(3) — repeat() is a decorator factory. It takes n=3 as an argument and returns the actual decorator. You need this when your decorator needs configuration.' },
      ]
    },

    {
      id: 'i04', level: 'intermediate', num: 4,
      title: 'Iterators and Generators',
      subtitle: '__iter__, __next__, yield, lazy evaluation',
      duration: 60,
      content: `
        <h3>Iterators</h3>
        <p>Any object with <code>__iter__</code> and <code>__next__</code> methods is an iterator. When <code>__next__</code> has nothing left, it raises <code>StopIteration</code>.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">iterator.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">Countdown</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, n): self.n = n
    <span class="c-keyword">def</span> <span class="c-fn">__iter__</span>(self): <span class="c-keyword">return</span> self
    <span class="c-keyword">def</span> <span class="c-fn">__next__</span>(self):
        <span class="c-keyword">if</span> self.n <= <span class="c-num">0</span>: <span class="c-keyword">raise</span> StopIteration
        self.n -= <span class="c-num">1</span>
        <span class="c-keyword">return</span> self.n + <span class="c-num">1</span>

<span class="c-keyword">for</span> n <span class="c-keyword">in</span> Countdown(<span class="c-num">3</span>):
    <span class="c-fn">print</span>(n)  <span class="c-comment"># 3, 2, 1</span></pre></div>
        <h3>Generators with yield</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">generator.py</span></div><pre><span class="c-keyword">def</span> <span class="c-fn">fibonacci</span>():
    a, b = <span class="c-num">0</span>, <span class="c-num">1</span>
    <span class="c-keyword">while</span> <span class="c-keyword">True</span>:
        <span class="c-keyword">yield</span> a
        a, b = b, a + b

fib = fibonacci()
<span class="c-fn">print</span>([<span class="c-fn">next</span>(fib) <span class="c-keyword">for</span> _ <span class="c-keyword">in</span> <span class="c-fn">range</span>(<span class="c-num">8</span>)])</pre></div>`,
      starter: `# Generator: infinite fibonacci
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# Take first 10
fib = fibonacci()
first_10 = [next(fib) for _ in range(10)]
print("Fibonacci:", first_10)

# Generator for reading large data in chunks
def read_in_chunks(data, chunk_size=3):
    for i in range(0, len(data), chunk_size):
        yield data[i:i+chunk_size]

data = list(range(1, 11))
print("Chunks:")
for chunk in read_in_chunks(data):
    print(" ", chunk)`,
      solution: ['Fibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]', 'Chunks:', '[1, 2, 3]', '[4, 5, 6]'],
      quiz: [
        { question: 'What keyword turns a function into a generator?', options: ['return', 'yield', 'generate', 'iter'], correct: 1, explanation: 'Any function containing "yield" is a generator function. Calling it returns a generator object. Values are produced lazily on each next() call.' },
        { question: 'What is the main advantage of generators over lists?', options: ['Generators are always faster', 'Generators use less memory — they produce values one at a time', 'Generators can store more items', 'Generators support indexing'], correct: 1, explanation: 'A list holds all values in memory. A generator produces them one at a time. For infinite sequences or huge datasets, this is critical.' },
        { question: 'What happens when a generator function returns (or runs out of statements)?', options: ['It starts over from the beginning', 'It raises StopIteration', 'It returns None forever', 'It raises GeneratorExit'], correct: 1, explanation: 'When a generator function exits (via return or reaching the end), it raises StopIteration. This signals for loops and next() that the sequence is exhausted.' },
      ]
    },

    {
      id: 'i05', level: 'intermediate', num: 5,
      title: 'Classes and Objects',
      subtitle: '__init__, instance vs class attributes, methods',
      duration: 65,
      content: `
        <h3>Defining a class</h3>
        <p>A class is a blueprint for creating objects. <code>__init__</code> is the constructor — it runs when you create an instance.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">classes.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">BankAccount</span>:
    interest_rate = <span class="c-num">0.05</span>  <span class="c-comment"># class attribute</span>

    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, owner, balance=<span class="c-num">0</span>):
        self.owner = owner        <span class="c-comment"># instance attribute</span>
        self.balance = balance

    <span class="c-keyword">def</span> <span class="c-fn">deposit</span>(self, amount):
        self.balance += amount
        <span class="c-keyword">return</span> self

    <span class="c-keyword">def</span> <span class="c-fn">withdraw</span>(self, amount):
        <span class="c-keyword">if</span> amount > self.balance:
            <span class="c-keyword">raise</span> ValueError(<span class="c-string">"Insufficient funds"</span>)
        self.balance -= amount
        <span class="c-keyword">return</span> self

    <span class="c-keyword">def</span> <span class="c-fn">__str__</span>(self):
        <span class="c-keyword">return</span> <span class="c-string">f"Account({self.owner}: £{self.balance:.2f})"</span></pre></div>`,
      starter: `class BankAccount:
    interest_rate = 0.05

    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance
        self.transactions = []

    def deposit(self, amount):
        self.balance += amount
        self.transactions.append(f"+{amount}")
        return self

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("Insufficient funds")
        self.balance -= amount
        self.transactions.append(f"-{amount}")
        return self

    def apply_interest(self):
        interest = self.balance * self.interest_rate
        self.balance += interest
        return round(interest, 2)

    def __str__(self):
        return f"Account({self.owner}: \${self.balance:.2f})"

acc = BankAccount("Alice", 1000)
acc.deposit(500).deposit(200)  # method chaining
acc.withdraw(100)
interest = acc.apply_interest()
print(acc)
print(f"Interest earned: \${interest}")
print(f"Transactions: {acc.transactions}")`,
      solution: ['Account(Alice: $1712.00)', 'Interest earned: $', 'Transactions: ['],
      quiz: [
        { question: 'What is "self" in a Python class method?', options: ['A keyword like "this" in Java', 'A reference to the current instance, passed automatically', 'The class itself', 'An optional first argument'], correct: 1, explanation: '"self" is just a convention — you could call it anything. Python automatically passes the instance as the first argument to instance methods. self.x accesses the instance\'s x attribute.' },
        { question: 'What is the difference between a class attribute and an instance attribute?', options: ['No difference', 'Class attributes are shared across all instances; instance attributes are per-object', 'Instance attributes are created in __init__ only', 'Class attributes are immutable'], correct: 1, explanation: 'Class attributes (defined outside __init__) are shared. Changing one affects all instances that haven\'t overridden it. Instance attributes (self.x = ...) are per-object.' },
        { question: 'What does __init__ do?', options: ['It creates the class', 'It is called when an instance is created, to initialize attributes', 'It is called when the object is deleted', 'It defines class attributes only'], correct: 1, explanation: '__init__ is the initializer (not strictly a constructor — __new__ creates the object). It runs immediately after the instance is created, letting you set up initial state.' },
      ]
    },

    {
      id: 'i06', level: 'intermediate', num: 6,
      title: 'Inheritance and Polymorphism',
      subtitle: 'super(), method overriding, isinstance',
      duration: 60,
      content: `
        <h3>Inheritance</h3>
        <p>A child class inherits all attributes and methods of its parent. Use <code>super()</code> to call the parent's methods.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">inheritance.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">Animal</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, name):
        self.name = name
    <span class="c-keyword">def</span> <span class="c-fn">speak</span>(self):
        <span class="c-keyword">raise</span> NotImplementedError

<span class="c-keyword">class</span> <span class="c-fn">Dog</span>(Animal):
    <span class="c-keyword">def</span> <span class="c-fn">speak</span>(self):
        <span class="c-keyword">return</span> <span class="c-string">f"</span>{self.name}<span class="c-string"> says Woof!"</span>

<span class="c-keyword">class</span> <span class="c-fn">Cat</span>(Animal):
    <span class="c-keyword">def</span> <span class="c-fn">speak</span>(self):
        <span class="c-keyword">return</span> <span class="c-string">f"</span>{self.name}<span class="c-string"> says Meow!"</span>

animals = [Dog(<span class="c-string">"Rex"</span>), Cat(<span class="c-string">"Luna"</span>)]
<span class="c-keyword">for</span> a <span class="c-keyword">in</span> animals:
    <span class="c-fn">print</span>(a.speak())</pre></div>`,
      starter: `class Shape:
    def __init__(self, color="white"):
        self.color = color

    def area(self):
        raise NotImplementedError("Subclasses must implement area()")

    def __str__(self):
        return f"{self.__class__.__name__}(color={self.color}, area={self.area():.2f})"

class Circle(Shape):
    def __init__(self, radius, color="white"):
        super().__init__(color)
        self.radius = radius

    def area(self):
        import math
        return math.pi * self.radius ** 2

class Rectangle(Shape):
    def __init__(self, width, height, color="white"):
        super().__init__(color)
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

shapes = [Circle(5, "red"), Rectangle(4, 6, "blue"), Circle(3)]
for s in shapes:
    print(s)
    print(f"  Is a Shape? {isinstance(s, Shape)}")`,
      solution: ['Circle(color=red, area=78.54)', 'Rectangle(color=blue, area=24.00)', 'Is a Shape? True'],
      quiz: [
        { question: 'What does super().__init__() do?', options: ['Creates a new instance of the parent', 'Calls the parent class\'s __init__ method', 'Overwrites the parent class', 'Imports the parent module'], correct: 1, explanation: 'super() returns a proxy to the parent class. super().__init__() calls the parent\'s constructor, letting you reuse initialization code instead of duplicating it.' },
        { question: 'What is polymorphism?', options: ['A class with many methods', 'Different classes responding to the same method name in their own way', 'Multiple inheritance', 'A function with multiple return types'], correct: 1, explanation: 'Polymorphism means "many forms" — Dog.speak() and Cat.speak() both respond to the speak() call but return different things. This lets you write code that works on any Animal.' },
        { question: 'What does isinstance(obj, ClassName) check?', options: ['Whether obj was created by ClassName directly', 'Whether obj is an instance of ClassName or any of its subclasses', 'Whether obj has all the methods of ClassName', 'Whether ClassName is imported'], correct: 1, explanation: 'isinstance() checks the entire inheritance chain. isinstance(dog, Animal) returns True even if Dog is a subclass of Animal. Prefer this over type(obj) == Dog.' },
      ]
    },

    {
      id: 'i07', level: 'intermediate', num: 7,
      title: 'Dunder Methods',
      subtitle: '__str__, __repr__, __eq__, operators, __len__',
      duration: 55,
      content: `
        <h3>The data model</h3>
        <p>Dunder (double-underscore) methods let your objects respond to Python operators and built-in functions. This is how Python achieves consistency — <code>len(x)</code> calls <code>x.__len__()</code>.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">dunders.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">Vector</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, x, y):
        self.x, self.y = x, y

    <span class="c-keyword">def</span> <span class="c-fn">__repr__</span>(self):
        <span class="c-keyword">return</span> <span class="c-string">f"Vector({self.x}, {self.y})"</span>

    <span class="c-keyword">def</span> <span class="c-fn">__add__</span>(self, other):
        <span class="c-keyword">return</span> Vector(self.x + other.x, self.y + other.y)

    <span class="c-keyword">def</span> <span class="c-fn">__eq__</span>(self, other):
        <span class="c-keyword">return</span> self.x == other.x <span class="c-keyword">and</span> self.y == other.y

v1 = Vector(<span class="c-num">1</span>, <span class="c-num">2</span>)
v2 = Vector(<span class="c-num">3</span>, <span class="c-num">4</span>)
<span class="c-fn">print</span>(v1 + v2)  <span class="c-comment"># Vector(4, 6)</span></pre></div>`,
      starter: `class Vector:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Vector({self.x}, {self.y})"

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other):
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, scalar):
        return Vector(self.x * scalar, self.y * scalar)

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __abs__(self):
        return (self.x**2 + self.y**2) ** 0.5

a = Vector(1, 2)
b = Vector(3, 4)
print(a + b)
print(a - b)
print(a * 3)
print(abs(b))
print(a == Vector(1, 2))`,
      solution: ['Vector(4, 6)', 'Vector(-2, -2)', 'Vector(3, 6)', '5.0', 'True'],
      quiz: [
        { question: 'What is the difference between __str__ and __repr__?', options: ['No difference', '__str__ is for humans (print/f-strings); __repr__ is for developers (debugging, repr())', '__repr__ is called by print(); __str__ is not used', '__str__ must return a string; __repr__ can return anything'], correct: 1, explanation: '__str__ should return a friendly, readable string for end users. __repr__ should return an unambiguous, developer-focused representation — ideally one you could paste into Python to recreate the object.' },
        { question: 'Which dunder method is called by len(obj)?', options: ['__size__', '__count__', '__len__', '__length__'], correct: 2, explanation: 'len(obj) calls obj.__len__(). Define __len__ to make your objects work with len().' },
        { question: 'If you define __eq__, what else should you usually define?', options: ['__ne__ only', '__hash__', '__lt__ and __gt__', '__eq__ is self-contained'], correct: 1, explanation: 'In Python 3, defining __eq__ automatically sets __hash__ to None, making your objects unhashable (can\'t be used as dict keys or set members). Define __hash__ explicitly to restore this.' },
      ]
    },

    {
      id: 'i08', level: 'intermediate', num: 8,
      title: 'Type Hints',
      subtitle: 'Basic types, Optional, Union, generics',
      duration: 50,
      content: `
        <h3>Why type hints?</h3>
        <p>Type hints don't affect runtime behaviour — Python ignores them at execution time. They exist for <strong>static analysis tools</strong> (mypy, pyright) and for humans reading your code.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">hints.py</span></div><pre><span class="c-keyword">from</span> typing <span class="c-keyword">import</span> Optional, Union, List, Dict

<span class="c-keyword">def</span> <span class="c-fn">greet</span>(name: <span class="c-fn">str</span>, times: <span class="c-fn">int</span> = <span class="c-num">1</span>) -> <span class="c-fn">str</span>:
    <span class="c-keyword">return</span> <span class="c-string">f"Hello, {name}! "</span> * times

<span class="c-keyword">def</span> <span class="c-fn">find_user</span>(user_id: <span class="c-fn">int</span>) -> Optional[<span class="c-fn">str</span>]:
    <span class="c-comment"># Returns a name or None</span>
    users = {<span class="c-num">1</span>: <span class="c-string">"Alice"</span>, <span class="c-num">2</span>: <span class="c-string">"Bob"</span>}
    <span class="c-keyword">return</span> users.get(user_id)

<span class="c-keyword">def</span> <span class="c-fn">process</span>(data: Union[<span class="c-fn">str</span>, <span class="c-fn">int</span>]) -> <span class="c-fn">str</span>:
    <span class="c-keyword">return</span> <span class="c-fn">str</span>(data).upper()</pre></div>
        <div class="callout tip"><strong>Python 3.10+:</strong> Use <code>X | Y</code> instead of <code>Union[X, Y]</code>, and <code>X | None</code> instead of <code>Optional[X]</code>.</div>`,
      starter: `from typing import Optional, Union, List, Dict, Tuple

def calculate_stats(numbers: List[float]) -> Dict[str, float]:
    """Return mean, min, max of a list of numbers."""
    if not numbers:
        return {}
    return {
        "mean": sum(numbers) / len(numbers),
        "min": min(numbers),
        "max": max(numbers),
    }

def parse_age(value: Union[str, int]) -> Optional[int]:
    """Parse age from string or int. Returns None if invalid."""
    try:
        age = int(value)
        return age if 0 <= age <= 150 else None
    except (ValueError, TypeError):
        return None

stats = calculate_stats([1.0, 2.5, 3.0, 4.5, 5.0])
for k, v in stats.items():
    print(f"{k}: {v:.2f}")

print(parse_age("25"))    # 25
print(parse_age("abc"))   # None
print(parse_age(200))     # None`,
      solution: ['mean: 3.20', 'min: 1.00', 'max: 5.00', '25', 'None'],
      quiz: [
        { question: 'What does Optional[str] mean as a type hint?', options: ['The parameter is optional to pass', 'The value can be str or None', 'The function might not return anything', 'The string can be empty'], correct: 1, explanation: 'Optional[X] is shorthand for Union[X, None]. It means the value can be of type X or None. Use it for function parameters or return types that might be absent.' },
        { question: 'Do type hints affect Python at runtime?', options: ['Yes, Python enforces them', 'No, they are purely informational', 'Only in Python 3.10+', 'Only for built-in types like str and int'], correct: 1, explanation: 'Python ignores type hints at runtime. They are used by static analysis tools like mypy or pyright, and by IDEs for autocompletion. You must run a type checker separately.' },
        { question: 'What does -> in a function signature indicate?', options: ['A comparison operator', 'The return type of the function', 'A generator function', 'A lambda shorthand'], correct: 1, explanation: 'def f(x: int) -> str: ... means "this function takes an int and returns a str". The -> annotation is the return type hint.' },
      ]
    },

    {
      id: 'i09', level: 'intermediate', num: 9,
      title: 'Unit Testing with pytest',
      subtitle: 'Writing tests, fixtures, parametrize, coverage',
      duration: 70,
      content: `
        <h3>Why test?</h3>
        <p>Tests catch bugs before production, document intended behaviour, and let you refactor with confidence. pytest is the industry-standard Python test framework.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">test_calculator.py</span></div><pre><span class="c-keyword">import</span> pytest

<span class="c-keyword">def</span> <span class="c-fn">add</span>(a, b): <span class="c-keyword">return</span> a + b
<span class="c-keyword">def</span> <span class="c-fn">divide</span>(a, b):
    <span class="c-keyword">if</span> b == <span class="c-num">0</span>: <span class="c-keyword">raise</span> ZeroDivisionError
    <span class="c-keyword">return</span> a / b

<span class="c-keyword">def</span> <span class="c-fn">test_add</span>():
    assert <span class="c-fn">add</span>(<span class="c-num">2</span>, <span class="c-num">3</span>) == <span class="c-num">5</span>

@pytest.mark.parametrize(<span class="c-string">"a,b,expected"</span>, [
    (<span class="c-num">10</span>, <span class="c-num">2</span>, <span class="c-num">5.0</span>),
    (<span class="c-num">9</span>, <span class="c-num">3</span>, <span class="c-num">3.0</span>),
])
<span class="c-keyword">def</span> <span class="c-fn">test_divide</span>(a, b, expected):
    assert <span class="c-fn">divide</span>(a, b) == expected

<span class="c-keyword">def</span> <span class="c-fn">test_divide_by_zero</span>():
    <span class="c-keyword">with</span> pytest.raises(ZeroDivisionError):
        <span class="c-fn">divide</span>(<span class="c-num">5</span>, <span class="c-num">0</span>)</pre></div>`,
      starter: `# Simulated pytest — we'll run assertions manually in the browser

def add(a, b): return a + b
def subtract(a, b): return a - b
def multiply(a, b): return a * b
def divide(a, b):
    if b == 0: raise ZeroDivisionError("cannot divide by zero")
    return a / b

def run_test(name, func):
    try:
        func()
        print(f"  PASS  {name}")
    except AssertionError as e:
        print(f"  FAIL  {name}: {e}")
    except Exception as e:
        print(f"  ERROR {name}: {e}")

print("Running tests...")

run_test("add positive", lambda: (assert_eq(add(2, 3), 5)))
run_test("add negative", lambda: (assert_eq(add(-1, -2), -3)))
run_test("divide normal", lambda: (assert_eq(divide(10, 2), 5.0)))
run_test("divide by zero", lambda: (_ for _ in ()).throw(ZeroDivisionError))

# Simpler version
def assert_eq(a, b):
    assert a == b, f"{a} != {b}"
    return True

print()
print("Test results:")
print("  add(2,3) ==", add(2,3))
print("  subtract(10,4) ==", subtract(10,4))
print("  multiply(3,7) ==", multiply(3,7))
print("  divide(15,3) ==", divide(15,3))
try:
    divide(1,0)
except ZeroDivisionError as e:
    print(f"  ZeroDivisionError caught: {e}")`,
      solution: ['Test results:', 'add(2,3) == 5', 'subtract(10,4) == 6', 'ZeroDivisionError caught'],
      quiz: [
        { question: 'What does the "assert" statement do in a test?', options: ['Prints a message', 'Raises AssertionError if the condition is False', 'Stops the program', 'Logs a warning'], correct: 1, explanation: 'assert condition, "message" raises AssertionError if condition is False. pytest intercepts these failures and reports them. In production code, avoid assert for validation — use explicit if/raise instead.' },
        { question: 'What is a pytest fixture?', options: ['A test that always passes', 'A reusable setup function injected into tests', 'A way to mark a test as skipped', 'A performance benchmark'], correct: 1, explanation: 'Fixtures set up test state (databases, temp files, mock objects) and are injected by name into test functions. They handle setup and teardown automatically.' },
        { question: 'What does @pytest.mark.parametrize do?', options: ['Runs a test multiple times with different inputs', 'Marks a test as slow', 'Groups tests together', 'Mocks a function'], correct: 0, explanation: '@pytest.mark.parametrize("a,b,expected", [(2,3,5), (0,0,0)]) runs the test once per row with different input values. This avoids copy-paste test code.' },
      ]
    },

    {
      id: 'i10', level: 'intermediate', num: 10,
      title: 'Custom Exceptions',
      subtitle: 'Exception hierarchy, context managers',
      duration: 45,
      content: `
        <h3>Creating custom exceptions</h3>
        <p>Subclass <code>Exception</code> (or a more specific built-in) to create domain-specific errors that make your code self-documenting.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">custom_errors.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">AppError</span>(Exception):
    <span class="c-string">"""Base for all app errors."""</span>

<span class="c-keyword">class</span> <span class="c-fn">ValidationError</span>(AppError):
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, field, msg):
        self.field = field
        super().__init__(<span class="c-string">f"</span>{field}<span class="c-string">: </span>{msg}<span class="c-string">"</span>)

<span class="c-keyword">class</span> <span class="c-fn">NotFoundError</span>(AppError):
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, resource, id):
        super().__init__(<span class="c-string">f"</span>{resource}<span class="c-string"> </span>{id}<span class="c-string"> not found"</span>)</pre></div>
        <h3>Context managers</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">context.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">Timer</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__enter__</span>(self):
        <span class="c-keyword">import</span> time; self.start = time.time()
        <span class="c-keyword">return</span> self
    <span class="c-keyword">def</span> <span class="c-fn">__exit__</span>(self, *args):
        self.elapsed = time.time() - self.start
        <span class="c-fn">print</span>(<span class="c-string">f"Elapsed: </span>{self.elapsed:.3f}<span class="c-string">s"</span>)

<span class="c-keyword">with</span> Timer():
    _ = <span class="c-fn">sum</span>(<span class="c-fn">range</span>(<span class="c-num">1_000_000</span>))</pre></div>`,
      starter: `class AppError(Exception):
    """Base application error."""

class ValidationError(AppError):
    def __init__(self, field, message):
        self.field = field
        super().__init__(f"Validation failed on '{field}': {message}")

class NotFoundError(AppError):
    def __init__(self, resource, identifier):
        super().__init__(f"{resource} not found: {identifier}")

def create_user(name, age):
    if not name or not name.strip():
        raise ValidationError("name", "cannot be empty")
    if not isinstance(age, int) or age < 0 or age > 150:
        raise ValidationError("age", f"must be 0-150, got {age}")
    return {"name": name, "age": age}

def get_user(users, user_id):
    if user_id not in users:
        raise NotFoundError("User", user_id)
    return users[user_id]

# Test
try:
    u = create_user("Alice", 30)
    print(f"Created: {u}")
except ValidationError as e:
    print(f"Validation: {e}")

try:
    create_user("", 25)
except ValidationError as e:
    print(f"Caught: {e}")

try:
    get_user({1: "Alice"}, 99)
except NotFoundError as e:
    print(f"Caught: {e}")`,
      solution: ["Created: {'name': 'Alice', 'age': 30}", "Caught: Validation failed on 'name': cannot be empty", 'Caught: User not found: 99'],
      quiz: [
        { question: 'Why create custom exception classes instead of using ValueError everywhere?', options: ['Custom exceptions are faster', 'They make intent clear and let callers catch specific error types', 'Built-in exceptions are deprecated', 'Python requires it for large projects'], correct: 1, explanation: 'Custom exceptions communicate domain intent. Callers can catch NotFoundError specifically without catching every ValueError. They also carry structured data (like a field name).' },
        { question: 'What two dunder methods define a context manager?', options: ['__enter__ and __exit__', '__start__ and __stop__', '__open__ and __close__', '__init__ and __del__'], correct: 0, explanation: '__enter__ runs when entering the "with" block and can return a value. __exit__ runs when leaving, even if an exception occurred. It receives the exception info as arguments.' },
        { question: 'What should a base exception class contain?', options: ['At least one method', 'A pass statement or a docstring is enough', 'A custom __init__ always', 'A class attribute'], correct: 1, explanation: 'A base exception class exists primarily for catch hierarchy. class AppError(Exception): pass (or a docstring) is perfectly valid. Subclasses add specifics.' },
      ]
    },

    {
      id: 'i11', level: 'intermediate', num: 11,
      title: 'Regular Expressions',
      subtitle: 're module, groups, match vs search, findall',
      duration: 60,
      content: `
        <h3>The re module</h3>
        <p>Regular expressions are patterns for matching and extracting text. Python's <code>re</code> module provides the tools.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">regex.py</span></div><pre><span class="c-keyword">import</span> re

text = <span class="c-string">"Contact: alice@example.com or bob@test.org"</span>

<span class="c-comment"># findall: get all matches</span>
emails = re.findall(<span class="c-string">r'[\w.+-]+@[\w-]+\.\w+'</span>, text)
<span class="c-fn">print</span>(emails)  <span class="c-comment"># ['alice@example.com', 'bob@test.org']</span>

<span class="c-comment"># Groups: extract parts</span>
m = re.search(<span class="c-string">r'(\w+)@(\w+)\.(\w+)'</span>, text)
<span class="c-fn">print</span>(m.group(<span class="c-num">0</span>))  <span class="c-comment"># full match</span>
<span class="c-fn">print</span>(m.group(<span class="c-num">1</span>))  <span class="c-comment"># alice</span>
<span class="c-fn">print</span>(m.group(<span class="c-num">2</span>))  <span class="c-comment"># example</span></pre></div>`,
      starter: `import re

# 1. Extract all phone numbers
text = "Call us: 555-1234 or 555-5678, emergency: 911"
phones = re.findall(r'\d{3}-\d{4}|\d{3}', text)
print("Phones:", phones)

# 2. Validate email format
def is_valid_email(email):
    pattern = r'^[\w.+-]+@[\w-]+\.[a-z]{2,}$'
    return bool(re.match(pattern, email, re.IGNORECASE))

emails = ["alice@example.com", "bad@", "test.user@co.uk", "no_at_sign"]
for e in emails:
    status = "valid" if is_valid_email(e) else "invalid"
    print(f"  {e}: {status}")

# 3. Replace and clean text
dirty = "Hello,   World!   Extra   spaces."
clean = re.sub(r'\s+', ' ', dirty)
print("Cleaned:", clean)`,
      solution: ['Phones:', '555-1234', 'alice@example.com: valid', 'bad@: invalid', 'Cleaned: Hello, World! Extra spaces.'],
      quiz: [
        { question: 'What is the difference between re.match() and re.search()?', options: ['No difference', 'match() only matches at the start of the string; search() scans the whole string', 'search() returns all matches; match() returns only the first', 'match() is case-sensitive; search() is not'], correct: 1, explanation: 're.match() only checks at the beginning of the string. re.search() scans through the entire string looking for the first match. For most use cases, search() is what you want.' },
        { question: 'What does the r prefix in r"\\d+" do?', options: ['Marks it as a regex', 'Creates a raw string — backslashes are literal', 'Makes it case-insensitive', 'Compiles the regex'], correct: 1, explanation: 'r"\\d+" is a raw string — Python does not interpret \\d as an escape sequence. Without r, you\'d need to write "\\\\d+" to get a literal backslash, which makes regex patterns hard to read.' },
        { question: 'What does re.sub(pattern, replacement, string) do?', options: ['Finds a pattern', 'Replaces all matches of pattern with replacement', 'Splits a string', 'Compiles a pattern'], correct: 1, explanation: 're.sub() replaces all occurrences of the pattern with the replacement string. re.sub(r"\\s+", " ", text) collapses multiple spaces into one.' },
      ]
    },

    {
      id: 'i12', level: 'intermediate', num: 12,
      title: 'Working with JSON and CSV',
      subtitle: 'json module, csv module, data normalisation',
      duration: 50,
      content: `
        <h3>JSON</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">json_demo.py</span></div><pre><span class="c-keyword">import</span> json

data = {<span class="c-string">"name"</span>: <span class="c-string">"Alice"</span>, <span class="c-string">"scores"</span>: [<span class="c-num">95</span>, <span class="c-num">87</span>]}

<span class="c-comment"># Dict → JSON string</span>
s = json.dumps(data, indent=<span class="c-num">2</span>)
<span class="c-fn">print</span>(s)

<span class="c-comment"># JSON string → Dict</span>
parsed = json.loads(s)
<span class="c-fn">print</span>(parsed[<span class="c-string">"name"</span>])  <span class="c-comment"># Alice</span></pre></div>
        <h3>CSV</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">csv_demo.py</span></div><pre><span class="c-keyword">import</span> csv, io

data = [[<span class="c-string">"name"</span>,<span class="c-string">"age"</span>],[<span class="c-string">"Alice"</span>,<span class="c-num">30</span>],[<span class="c-string">"Bob"</span>,<span class="c-num">25</span>]]
buf = io.StringIO()
writer = csv.writer(buf)
writer.writerows(data)

buf.seek(<span class="c-num">0</span>)
reader = csv.DictReader(buf)
<span class="c-keyword">for</span> row <span class="c-keyword">in</span> reader:
    <span class="c-fn">print</span>(row[<span class="c-string">"name"</span>], row[<span class="c-string">"age"</span>])</pre></div>`,
      starter: `import json
import csv
import io

# --- JSON ---
users = [
    {"id": 1, "name": "Alice", "scores": [95, 87, 92]},
    {"id": 2, "name": "Bob",   "scores": [78, 85, 90]},
]

# Serialize to JSON
json_str = json.dumps(users, indent=2)
print("JSON output:")
print(json_str)

# Parse back and compute averages
parsed = json.loads(json_str)
for user in parsed:
    avg = sum(user["scores"]) / len(user["scores"])
    print(f"{user['name']}: avg = {avg:.1f}")

# --- CSV ---
print("\\nCSV output:")
buf = io.StringIO()
writer = csv.DictWriter(buf, fieldnames=["id","name","avg_score"])
writer.writeheader()
for user in parsed:
    avg = sum(user["scores"]) / len(user["scores"])
    writer.writerow({"id": user["id"], "name": user["name"], "avg_score": round(avg,1)})

buf.seek(0)
print(buf.read())`,
      solution: ['JSON output:', '"name": "Alice"', 'Alice: avg = 91.3', 'CSV output:', 'id,name,avg_score'],
      quiz: [
        { question: 'What is the difference between json.dumps() and json.dump()?', options: ['No difference', 'dumps() returns a string; dump() writes to a file object', 'dump() returns a string; dumps() writes to a file', 'dumps() only handles dicts'], correct: 1, explanation: 'json.dumps(obj) → string. json.dump(obj, file) → writes to file. The "s" stands for "string". Same pattern applies to json.loads() vs json.load().' },
        { question: 'What does csv.DictReader do?', options: ['Writes CSV as dicts', 'Reads CSV rows as dicts with header names as keys', 'Converts a dict to CSV format', 'Reads only the header row'], correct: 1, explanation: 'csv.DictReader reads each row as an OrderedDict (Python 3.8+: regular dict) using the first row as field names. This makes rows easier to work with than indexed lists.' },
        { question: 'What is JSON serialization?', options: ['Saving data to a database', 'Converting a Python object to a JSON string', 'Encrypting data', 'Compressing data'], correct: 1, explanation: 'Serialization is converting an object to a transferable format (JSON, XML, binary). json.dumps() serializes a Python dict/list to a JSON string. json.loads() deserializes it back.' },
      ]
    },

    {
      id: 'i13', level: 'intermediate', num: 13,
      title: 'Virtual Environments and pip',
      subtitle: 'venv, pip, requirements.txt, dependencies',
      duration: 40,
      content: `
        <h3>Why virtual environments?</h3>
        <p>Different projects need different package versions. Virtual environments isolate each project's dependencies so they don't clash.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">terminal</span></div><pre><span class="c-comment"># Create a virtual environment</span>
python3 -m venv .venv

<span class="c-comment"># Activate it</span>
source .venv/bin/activate   <span class="c-comment"># macOS/Linux</span>
.venv\\Scripts\\activate    <span class="c-comment"># Windows</span>

<span class="c-comment"># Install packages</span>
pip install requests flask

<span class="c-comment"># Freeze dependencies</span>
pip freeze > requirements.txt

<span class="c-comment"># Install from requirements</span>
pip install -r requirements.txt</pre></div>
        <div class="callout tip"><strong>Always activate your venv</strong> before installing packages. Check with <code>which python</code> — it should point inside your .venv folder.</div>
        <div class="callout warning"><strong>Don't commit .venv/</strong> to git — add it to .gitignore. Commit requirements.txt instead so teammates can recreate the environment.</div>`,
      starter: `# This lesson is about command-line tooling.
# Here we simulate what pip freeze looks like and
# demonstrate version checking in Python.

import sys
import platform

print(f"Python version: {sys.version}")
print(f"Platform: {platform.system()} {platform.release()}")

# Simulate a requirements.txt
requirements = {
    "requests": "2.31.0",
    "flask": "3.0.0",
    "pytest": "7.4.0",
    "black": "23.9.1",
    "mypy": "1.5.1",
}

print("\\nSimulated requirements.txt:")
print("-" * 30)
for pkg, version in requirements.items():
    print(f"{pkg}=={version}")

# Version comparison
def version_tuple(v):
    return tuple(int(x) for x in v.split("."))

def is_outdated(current, minimum):
    return version_tuple(current) < version_tuple(minimum)

print("\\nVersion checks:")
print(f"requests 2.31.0 < 2.32.0? {is_outdated('2.31.0', '2.32.0')}")
print(f"flask 3.0.0 < 2.0.0? {is_outdated('3.0.0', '2.0.0')}")`,
      solution: ['Python version:', 'Simulated requirements.txt:', 'requests==2.31.0', 'flask==3.0.0', 'Version checks:'],
      quiz: [
        { question: 'What does "pip freeze > requirements.txt" do?', options: ['Installs all packages', 'Saves the current installed packages and versions to a file', 'Deletes the virtual environment', 'Updates all packages'], correct: 1, explanation: 'pip freeze outputs all installed packages with their exact versions. Redirecting to requirements.txt saves this list so others can install the same versions with pip install -r requirements.txt.' },
        { question: 'Why should you NOT commit your .venv folder to git?', options: ['It is too large and contains platform-specific binaries', 'pip cannot read it', 'It would break Python', 'Virtual environments cannot be version controlled'], correct: 0, explanation: '.venv contains compiled binaries specific to your OS and CPU. It can be hundreds of MB. Instead, commit requirements.txt so teammates recreate it locally with their own platform binaries.' },
        { question: 'What is the purpose of a virtual environment?', options: ['To speed up Python', 'To isolate project dependencies so different projects can use different package versions', 'To enable Python on restricted machines', 'To compile Python to bytecode'], correct: 1, explanation: 'Without venvs, all projects share one global Python installation. Project A needs requests 2.2, project B needs 2.3 — conflict. Venvs give each project its own isolated package set.' },
      ]
    },

    {
      id: 'i14', level: 'intermediate', num: 14,
      title: 'Recursion and Memoization',
      subtitle: 'Base cases, call stack, functools.lru_cache',
      duration: 60,
      content: `
        <h3>Recursion</h3>
        <p>A function that calls itself. Every recursive function needs a <strong>base case</strong> (to stop) and a <strong>recursive case</strong> (to reduce the problem).</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">recursion.py</span></div><pre><span class="c-keyword">def</span> <span class="c-fn">factorial</span>(n):
    <span class="c-keyword">if</span> n <= <span class="c-num">1</span>: <span class="c-keyword">return</span> <span class="c-num">1</span>     <span class="c-comment"># base case</span>
    <span class="c-keyword">return</span> n * <span class="c-fn">factorial</span>(n - <span class="c-num">1</span>) <span class="c-comment"># recursive case</span>

<span class="c-fn">print</span>(<span class="c-fn">factorial</span>(<span class="c-num">5</span>))  <span class="c-comment"># 120</span></pre></div>
        <h3>Memoization with lru_cache</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">memoize.py</span></div><pre><span class="c-keyword">from</span> functools <span class="c-keyword">import</span> lru_cache

@lru_cache(maxsize=<span class="c-keyword">None</span>)
<span class="c-keyword">def</span> <span class="c-fn">fib</span>(n):
    <span class="c-keyword">if</span> n < <span class="c-num">2</span>: <span class="c-keyword">return</span> n
    <span class="c-keyword">return</span> <span class="c-fn">fib</span>(n-<span class="c-num">1</span>) + <span class="c-fn">fib</span>(n-<span class="c-num">2</span>)

<span class="c-fn">print</span>(<span class="c-fn">fib</span>(<span class="c-num">50</span>))   <span class="c-comment"># instant — without cache this would take ages</span></pre></div>`,
      starter: `from functools import lru_cache
import time

# Fibonacci WITHOUT cache — exponential time
def fib_slow(n):
    if n < 2: return n
    return fib_slow(n-1) + fib_slow(n-2)

# Fibonacci WITH cache — linear time
@lru_cache(maxsize=None)
def fib_fast(n):
    if n < 2: return n
    return fib_fast(n-1) + fib_fast(n-2)

# Compare
start = time.time()
result = fib_slow(30)
slow_time = time.time() - start

start = time.time()
result2 = fib_fast(30)
fast_time = time.time() - start

print(f"fib(30) = {result}")
print(f"Without cache: {slow_time*1000:.1f}ms")
print(f"With cache:    {fast_time*1000:.3f}ms")
print(f"Speedup: {slow_time/max(fast_time,0.0001):.0f}x")
print(f"fib(50) = {fib_fast(50)}")`,
      solution: ['fib(30) = 832040', 'Without cache:', 'With cache:', 'Speedup:', 'fib(50) = 12586269025'],
      quiz: [
        { question: 'What is a base case in recursion?', options: ['The first call to the function', 'The condition that stops the recursion', 'The deepest level of recursion', 'The return value'], correct: 1, explanation: 'Without a base case, a recursive function calls itself forever, eventually hitting Python\'s recursion limit and raising RecursionError. The base case is the stopping condition.' },
        { question: 'What does @lru_cache do?', options: ['Makes a function run in parallel', 'Caches function results so repeated calls with the same arguments return instantly', 'Limits how many times a function can be called', 'Converts a recursive function to iterative'], correct: 1, explanation: 'lru_cache (Least Recently Used cache) stores function results by their arguments. If fib(35) is called again, it returns the cached value instead of recomputing.' },
        { question: 'What error does Python raise when recursion is too deep?', options: ['StackOverflowError', 'RecursionError', 'MemoryError', 'RuntimeError'], correct: 1, explanation: 'Python has a default recursion limit of 1000 (check with sys.getrecursionlimit()). Exceeding it raises RecursionError. Change with sys.setrecursionlimit(), but consider an iterative approach instead.' },
      ]
    },

    {
      id: 'i15', level: 'intermediate', num: 15,
      title: 'Intermediate Project: Task Manager',
      subtitle: 'OOP, JSON storage, type hints, testing',
      duration: 120,
      content: `
        <h3>The project</h3>
        <p>A command-line task manager that uses OOP, stores data as JSON, uses type hints throughout, and is tested with assertions. This combines every intermediate concept.</p>
        <div class="callout tip"><strong>Features:</strong> Add tasks, mark complete, filter by status, save/load from JSON, search by keyword.</div>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">architecture.py</span></div><pre><span class="c-keyword">from</span> dataclasses <span class="c-keyword">import</span> dataclass, field
<span class="c-keyword">from</span> typing <span class="c-keyword">import</span> List, Optional
<span class="c-keyword">import</span> json
<span class="c-keyword">from</span> datetime <span class="c-keyword">import</span> datetime

@dataclass
<span class="c-keyword">class</span> <span class="c-fn">Task</span>:
    title: str
    done: bool = <span class="c-keyword">False</span>
    created: str = field(default_factory=<span class="c-keyword">lambda</span>: datetime.now().isoformat())

<span class="c-keyword">class</span> <span class="c-fn">TaskManager</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self): self.tasks: List[Task] = []
    <span class="c-keyword">def</span> <span class="c-fn">add</span>(self, title: str) -> Task: ...
    <span class="c-keyword">def</span> <span class="c-fn">complete</span>(self, idx: int) -> None: ...
    <span class="c-keyword">def</span> <span class="c-fn">pending</span>(self) -> List[Task]: ...</pre></div>`,
      starter: `from dataclasses import dataclass, field, asdict
from typing import List, Optional
import json
from datetime import datetime

@dataclass
class Task:
    title: str
    done: bool = False
    priority: str = "medium"  # low, medium, high
    created: str = field(default_factory=lambda: datetime.now().strftime("%Y-%m-%d"))

    def __str__(self):
        status = "✓" if self.done else "○"
        return f"[{status}] [{self.priority:^6}] {self.title}"

class TaskManager:
    def __init__(self):
        self.tasks: List[Task] = []

    def add(self, title: str, priority: str = "medium") -> Task:
        task = Task(title=title, priority=priority)
        self.tasks.append(task)
        return task

    def complete(self, idx: int) -> None:
        self.tasks[idx].done = True

    def pending(self) -> List[Task]:
        return [t for t in self.tasks if not t.done]

    def search(self, keyword: str) -> List[Task]:
        kw = keyword.lower()
        return [t for t in self.tasks if kw in t.title.lower()]

    def to_json(self) -> str:
        return json.dumps([asdict(t) for t in self.tasks], indent=2)

    def summary(self) -> str:
        total = len(self.tasks)
        done = sum(1 for t in self.tasks if t.done)
        return f"{done}/{total} tasks complete"

# Demo
tm = TaskManager()
tm.add("Write unit tests", "high")
tm.add("Update documentation", "medium")
tm.add("Fix login bug", "high")
tm.add("Refactor database layer", "low")
tm.add("Add type hints", "medium")

tm.complete(0)
tm.complete(2)

print("All tasks:")
for i, task in enumerate(tm.tasks):
    print(f"  {i}. {task}")

print(f"\\n{tm.summary()}")
print(f"\\nPending ({len(tm.pending())}):")
for t in tm.pending():
    print(f"  {t}")

print(f"\\nSearch 'type': {[t.title for t in tm.search('type')]}")`,
      solution: ['All tasks:', '[✓] [ high ] Write unit tests', '2/5 tasks complete', 'Pending (3):', "Search 'type': ['Add type hints']"],
      quiz: [
        { question: 'What does @dataclass provide?', options: ['A database connection', 'Auto-generated __init__, __repr__, __eq__ based on class fields', 'A way to inherit from multiple classes', 'Immutable class attributes'], correct: 1, explanation: '@dataclass auto-generates boilerplate: __init__ with all fields as parameters, __repr__, and __eq__. It massively reduces the code you write for data-holding classes.' },
        { question: 'In the task manager, why use a list comprehension for pending()?', options: ['Lists are required for type hints', 'It is concise and creates a new list without modifying the original', 'filter() does not work with dataclasses', 'It is faster than a loop'], correct: 1, explanation: '[t for t in self.tasks if not t.done] creates a new list of pending tasks without changing self.tasks. This is clean, readable, and idiomatic Python.' },
        { question: 'What does asdict() from dataclasses do?', options: ['Converts a dict to a dataclass', 'Recursively converts a dataclass instance to a dict', 'Sorts the dataclass fields', 'Creates a JSON string'], correct: 1, explanation: 'asdict(task) converts a Task dataclass to {"title": "...", "done": False, ...}. This is what you need before passing to json.dumps() since json can\'t serialize dataclasses directly.' },
      ]
    },

  ],

  /* ═══════════════════════════════════════════════════════
     ADVANCED — 15 lessons
  ═══════════════════════════════════════════════════════ */
  advanced: [

    {
      id: 'a01', level: 'advanced', num: 1,
      title: 'Threading vs Multiprocessing',
      subtitle: 'GIL, CPU-bound vs IO-bound, when to use each',
      duration: 75,
      content: `
        <h3>The GIL</h3>
        <p>CPython has a <strong>Global Interpreter Lock</strong> — only one thread executes Python bytecode at a time. Threading doesn't give you true parallelism for CPU-bound work. But for IO-bound work (network, disk), threads work well because the GIL is released during IO waits.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">threading_demo.py</span></div><pre><span class="c-keyword">import</span> threading
<span class="c-keyword">import</span> time

<span class="c-keyword">def</span> <span class="c-fn">download</span>(url):
    time.sleep(<span class="c-num">1</span>)  <span class="c-comment"># simulate IO wait</span>
    <span class="c-fn">print</span>(<span class="c-string">f"Downloaded: {url}"</span>)

urls = [<span class="c-string">"a.com"</span>, <span class="c-string">"b.com"</span>, <span class="c-string">"c.com"</span>]
threads = [threading.Thread(target=download, args=(u,)) <span class="c-keyword">for</span> u <span class="c-keyword">in</span> urls]
<span class="c-keyword">for</span> t <span class="c-keyword">in</span> threads: t.start()
<span class="c-keyword">for</span> t <span class="c-keyword">in</span> threads: t.join()</pre></div>
        <h3>Multiprocessing</h3>
        <p>Use <code>multiprocessing</code> for CPU-bound work. Each process has its own Python interpreter and GIL — true parallelism.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">mp_demo.py</span></div><pre><span class="c-keyword">from</span> multiprocessing <span class="c-keyword">import</span> Pool

<span class="c-keyword">def</span> <span class="c-fn">cpu_work</span>(n): <span class="c-keyword">return</span> <span class="c-fn">sum</span>(i**<span class="c-num">2</span> <span class="c-keyword">for</span> i <span class="c-keyword">in</span> <span class="c-fn">range</span>(n))

<span class="c-keyword">with</span> Pool(<span class="c-num">4</span>) <span class="c-keyword">as</span> p:
    results = p.map(cpu_work, [<span class="c-num">1_000_000</span>] * <span class="c-num">4</span>)</pre></div>`,
      starter: `import threading
import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

# Simulate IO-bound work (good for threads)
def fetch_url(url):
    time.sleep(0.1)  # simulated network IO
    return f"200 OK: {url}"

urls = [f"https://example.com/page/{i}" for i in range(8)]

# Sequential
start = time.time()
results = [fetch_url(u) for u in urls]
seq_time = time.time() - start
print(f"Sequential: {seq_time:.2f}s ({len(results)} requests)")

# Threaded
start = time.time()
with ThreadPoolExecutor(max_workers=4) as executor:
    results = list(executor.map(fetch_url, urls))
thread_time = time.time() - start
print(f"Threaded:   {thread_time:.2f}s ({len(results)} requests)")
print(f"Speedup: {seq_time/thread_time:.1f}x")

# CPU-bound task
def cpu_sum(n):
    return sum(i**2 for i in range(n))

print(f"\\nCPU sum(100k) = {cpu_sum(100_000):,}")`,
      solution: ['Sequential:', 'Threaded:', 'Speedup:', 'CPU sum(100k)'],
      quiz: [
        { question: 'Why does threading not improve performance for CPU-bound Python code?', options: ['Threads are slow to create', 'The GIL prevents multiple threads from executing Python bytecode simultaneously', 'Python threads use only one CPU core by design', 'Threads have no shared memory'], correct: 1, explanation: 'The Global Interpreter Lock ensures only one thread runs Python bytecode at a time. For CPU-bound work, threads take turns rather than running truly in parallel. Use multiprocessing to bypass the GIL.' },
        { question: 'When should you use threading vs multiprocessing?', options: ['Always use multiprocessing', 'Threading for IO-bound; multiprocessing for CPU-bound', 'Threading for CPU-bound; multiprocessing for IO-bound', 'They are interchangeable'], correct: 1, explanation: 'IO-bound: threads work well because the GIL is released during IO. CPU-bound: use multiprocessing — each process has its own GIL and can truly run in parallel.' },
        { question: 'What does ThreadPoolExecutor provide?', options: ['A process pool', 'A high-level interface for running tasks concurrently with a thread pool', 'Async/await syntax', 'Thread-safe data structures'], correct: 1, explanation: 'ThreadPoolExecutor (from concurrent.futures) manages a pool of threads. executor.map(func, items) runs func on each item using the thread pool — much cleaner than creating threads manually.' },
      ]
    },

    {
      id: 'a02', level: 'advanced', num: 2,
      title: 'Async Programming',
      subtitle: 'asyncio, async/await, event loop, tasks',
      duration: 90,
      content: `
        <h3>What is async?</h3>
        <p>Async lets one thread handle thousands of IO operations concurrently by <strong>cooperatively yielding control</strong> during waits. Perfect for network servers and data pipelines.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">async_demo.py</span></div><pre><span class="c-keyword">import</span> asyncio

<span class="c-keyword">async def</span> <span class="c-fn">fetch</span>(url: str) -> str:
    <span class="c-keyword">await</span> asyncio.sleep(<span class="c-num">1</span>)  <span class="c-comment"># yields control</span>
    <span class="c-keyword">return</span> <span class="c-string">f"data from {url}"</span>

<span class="c-keyword">async def</span> <span class="c-fn">main</span>():
    <span class="c-comment"># Run 3 fetches concurrently</span>
    results = <span class="c-keyword">await</span> asyncio.gather(
        fetch(<span class="c-string">"a.com"</span>),
        fetch(<span class="c-string">"b.com"</span>),
        fetch(<span class="c-string">"c.com"</span>),
    )
    <span class="c="comment"># All done in ~1s instead of ~3s</span>
    <span class="c-fn">print</span>(results)

asyncio.run(main())</pre></div>
        <div class="callout tip"><strong>await</strong> can only be used inside <code>async def</code> functions. It suspends the current coroutine until the awaitable completes, allowing the event loop to run other coroutines.</div>`,
      starter: `import asyncio
import time

async def simulate_api_call(name, delay):
    """Simulates an API call that takes 'delay' seconds."""
    await asyncio.sleep(delay)
    return f"{name}: done in {delay}s"

async def main():
    print("--- Sequential approach ---")
    start = time.time()
    r1 = await simulate_api_call("users API", 0.3)
    r2 = await simulate_api_call("posts API", 0.2)
    r3 = await simulate_api_call("comments API", 0.1)
    seq_time = time.time() - start
    print(f"Results: {[r1, r2, r3]}")
    print(f"Time: {seq_time:.2f}s")

    print("\\n--- Concurrent with gather ---")
    start = time.time()
    results = await asyncio.gather(
        simulate_api_call("users API", 0.3),
        simulate_api_call("posts API", 0.2),
        simulate_api_call("comments API", 0.1),
    )
    conc_time = time.time() - start
    print(f"Results: {results}")
    print(f"Time: {conc_time:.2f}s")
    print(f"Speedup: {seq_time/conc_time:.1f}x")

asyncio.run(main())`,
      solution: ['Sequential approach', 'Concurrent with gather', 'Speedup:'],
      quiz: [
        { question: 'What does "await" do in an async function?', options: ['Stops the program', 'Suspends the current coroutine and yields control to the event loop', 'Creates a new thread', 'Blocks all other code'], correct: 1, explanation: 'await pauses the current coroutine until the awaitable completes, but yields control back to the event loop so other coroutines can run. This is cooperative multitasking.' },
        { question: 'What is asyncio.gather() used for?', options: ['Collecting garbage', 'Running multiple coroutines concurrently and waiting for all to complete', 'Creating threads', 'Handling exceptions in async code'], correct: 1, explanation: 'asyncio.gather(*coroutines) schedules all coroutines to run concurrently and returns their results as a list when all complete. Essential for making parallel async calls.' },
        { question: 'When should you use async/await vs threading?', options: ['Async is always better', 'Async for IO-bound work with many concurrent operations; threading for simpler concurrency or legacy code', 'Threading is always better', 'They are identical in behavior'], correct: 1, explanation: 'Async/await has lower overhead than threads (no OS thread per connection) and scales to thousands of concurrent operations. But it requires all libraries to be async-compatible.' },
      ]
    },

    {
      id: 'a03', level: 'advanced', num: 3,
      title: 'Metaclasses',
      subtitle: 'type(), __new__, class creation hooks',
      duration: 80,
      content: `
        <h3>Classes are objects too</h3>
        <p>In Python, everything is an object — including classes. The type of a class is its <strong>metaclass</strong>. By default that's <code>type</code>. You can customize class creation by defining a metaclass.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">metaclass.py</span></div><pre><span class="c-comment"># type() dynamically creates classes</span>
Dog = <span class="c-fn">type</span>(<span class="c-string">'Dog'</span>, (object,), {<span class="c-string">'speak'</span>: <span class="c-keyword">lambda</span> self: <span class="c-string">'Woof'</span>})
<span class="c-fn">print</span>(Dog().speak())  <span class="c-comment"># Woof</span>

<span class="c-comment"># Custom metaclass</span>
<span class="c-keyword">class</span> <span class="c-fn">Singleton</span>(type):
    _instances = {}
    <span class="c-keyword">def</span> <span class="c-fn">__call__</span>(cls, *args, **kwargs):
        <span class="c-keyword">if</span> cls <span class="c-keyword">not in</span> cls._instances:
            cls._instances[cls] = super().__call__(*args, **kwargs)
        <span class="c-keyword">return</span> cls._instances[cls]

<span class="c-keyword">class</span> <span class="c-fn">Config</span>(metaclass=Singleton):
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self): self.debug = <span class="c-keyword">False</span></pre></div>`,
      starter: `# Metaclass: auto-register subclasses
class PluginMeta(type):
    """Metaclass that registers all subclasses automatically."""
    registry = {}

    def __new__(mcs, name, bases, namespace):
        cls = super().__new__(mcs, name, bases, namespace)
        if bases:  # Don't register the base class itself
            mcs.registry[name] = cls
        return cls

class Plugin(metaclass=PluginMeta):
    def run(self):
        raise NotImplementedError

class EmailPlugin(Plugin):
    def run(self):
        return "Sending email..."

class SlackPlugin(Plugin):
    def run(self):
        return "Posting to Slack..."

class WebhookPlugin(Plugin):
    def run(self):
        return "Firing webhook..."

# The registry is populated automatically
print("Registered plugins:")
for name, cls in PluginMeta.registry.items():
    instance = cls()
    print(f"  {name}: {instance.run()}")

# Singleton via metaclass
class SingletonMeta(type):
    _instances = {}
    def __call__(cls, *args, **kwargs):
        if cls not in cls._instances:
            cls._instances[cls] = super().__call__(*args, **kwargs)
        return cls._instances[cls]

class Config(metaclass=SingletonMeta):
    def __init__(self):
        self.debug = False

c1, c2 = Config(), Config()
print(f"\\nSingleton works: {c1 is c2}")`,
      solution: ['Registered plugins:', 'EmailPlugin: Sending email...', 'SlackPlugin: Posting to Slack...', 'Singleton works: True'],
      quiz: [
        { question: 'What is a metaclass?', options: ['A class with many methods', 'The class of a class — it controls how classes are created', 'An abstract base class', 'A class that cannot be instantiated'], correct: 1, explanation: 'Every class in Python has a metaclass. The default is "type". A metaclass is a class whose instances are classes. It lets you customize class creation, attribute access, and method definition.' },
        { question: 'What does type("Dog", (object,), {"bark": lambda self: "Woof"}) do?', options: ['Checks the type of Dog', 'Dynamically creates a new class called Dog', 'Converts Dog to a string', 'Raises a TypeError'], correct: 1, explanation: 'type() with 3 arguments creates a new class: type(name, bases_tuple, namespace_dict). This is equivalent to writing a class statement but done programmatically.' },
        { question: 'What is the most common practical use of metaclasses?', options: ['Speeding up Python', 'Class registries, ORM model definition, enforcing APIs', 'Replacing inheritance', 'Creating anonymous functions'], correct: 1, explanation: 'Django\'s ORM uses metaclasses to turn class attributes into database columns. Plugin systems use them to register subclasses. API frameworks use them to enforce method implementations.' },
      ]
    },

    {
      id: 'a04', level: 'advanced', num: 4,
      title: 'Descriptors and the Data Model',
      subtitle: '__get__, __set__, properties under the hood',
      duration: 70,
      content: `
        <h3>What is a descriptor?</h3>
        <p>A descriptor is an object with <code>__get__</code>, <code>__set__</code>, or <code>__delete__</code> defined. When assigned as a class attribute, Python calls these methods instead of normal attribute access. <code>property</code> is a descriptor.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">descriptor.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">Validated</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__set_name__</span>(self, owner, name):
        self._name = <span class="c-string">f"_</span>{name}<span class="c-string">"</span>
    <span class="c-keyword">def</span> <span class="c-fn">__get__</span>(self, obj, objtype=<span class="c-keyword">None</span>):
        <span class="c-keyword">return</span> <span class="c-fn">getattr</span>(obj, self._name, <span class="c-keyword">None</span>)
    <span class="c-keyword">def</span> <span class="c-fn">__set__</span>(self, obj, value):
        <span class="c-keyword">if</span> <span class="c-keyword">not</span> <span class="c-fn">isinstance</span>(value, <span class="c-fn">int</span>):
            <span class="c-keyword">raise</span> TypeError(<span class="c-string">"Must be int"</span>)
        <span class="c-fn">setattr</span>(obj, self._name, value)

<span class="c-keyword">class</span> <span class="c-fn">Point</span>:
    x = Validated()
    y = Validated()</pre></div>`,
      starter: `class TypedAttribute:
    """Descriptor that enforces a type."""
    def __init__(self, expected_type):
        self.expected_type = expected_type
        self._name = None

    def __set_name__(self, owner, name):
        self._name = f"_{name}"

    def __get__(self, obj, objtype=None):
        if obj is None:
            return self
        return getattr(obj, self._name, None)

    def __set__(self, obj, value):
        if not isinstance(value, self.expected_type):
            raise TypeError(
                f"{self._name[1:]} must be {self.expected_type.__name__}, "
                f"got {type(value).__name__}"
            )
        setattr(obj, self._name, value)

class Person:
    name = TypedAttribute(str)
    age  = TypedAttribute(int)

    def __init__(self, name, age):
        self.name = name
        self.age = age

    def __repr__(self):
        return f"Person(name={self.name!r}, age={self.age})"

p = Person("Alice", 30)
print(p)

try:
    p.age = "thirty"
except TypeError as e:
    print(f"TypeError: {e}")

try:
    p.name = 42
except TypeError as e:
    print(f"TypeError: {e}")

print(f"Valid update: {Person('Bob', 25)}")`,
      solution: ["Person(name='Alice', age=30)", "TypeError: age must be int", "TypeError: name must be str", "Person(name='Bob', age=25)"],
      quiz: [
        { question: 'What triggers a descriptor\'s __get__ method?', options: ['Calling the descriptor as a function', 'Accessing the attribute on an instance (obj.attr)', 'Using type() on the descriptor', 'Deleting the attribute'], correct: 1, explanation: 'When you do obj.attr and attr is a descriptor (has __get__), Python calls attr.__get__(obj, type(obj)) instead of the normal attribute lookup.' },
        { question: 'What is property() built on?', options: ['A special C extension', 'The descriptor protocol — property is a descriptor', 'Metaclasses', 'Closures'], correct: 1, explanation: 'property is a built-in descriptor. @property is equivalent to creating a property descriptor instance as a class attribute. Understanding descriptors lets you build more flexible alternatives.' },
        { question: 'What does __set_name__ allow a descriptor to do?', options: ['Set its own name to something custom', 'Know the attribute name it was assigned to in the class body', 'Override __setattr__ globally', 'Create class-level validators'], correct: 1, explanation: '__set_name__(owner, name) is called when the descriptor is assigned in a class body. It lets the descriptor store the attribute name — needed for storing per-instance values.' },
      ]
    },

    {
      id: 'a05', level: 'advanced', num: 5,
      title: 'Memory Management',
      subtitle: 'Reference counting, gc module, __slots__',
      duration: 65,
      content: `
        <h3>Reference counting</h3>
        <p>CPython's primary memory management strategy: every object has a reference count. When it reaches zero, the object is immediately freed.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">refcount.py</span></div><pre><span class="c-keyword">import</span> sys

x = [<span class="c-num">1</span>, <span class="c-num">2</span>, <span class="c-num">3</span>]
<span class="c-fn">print</span>(sys.getrefcount(x))  <span class="c-comment"># 2 (x + arg to getrefcount)</span>

y = x  <span class="c-comment"># ref count increases</span>
<span class="c-fn">print</span>(sys.getrefcount(x))  <span class="c-comment"># 3</span>

<span class="c-keyword">del</span> y  <span class="c-comment"># ref count decreases</span>
<span class="c-fn">print</span>(sys.getrefcount(x))  <span class="c-comment"># 2</span></pre></div>
        <h3>__slots__</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">slots.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">Point</span>:
    __slots__ = [<span class="c-string">'x'</span>, <span class="c-string">'y'</span>]  <span class="c-comment"># no __dict__</span>
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, x, y):
        self.x, self.y = x, y</pre></div>`,
      starter: `import sys
import gc

# Reference counting
x = {"key": "value"}
print(f"Initial refcount: {sys.getrefcount(x)}")

y = x
print(f"After y=x: {sys.getrefcount(x)}")

z = [x, x, x]
print(f"After z=[x,x,x]: {sys.getrefcount(x)}")

del z
print(f"After del z: {sys.getrefcount(x)}")

# __slots__ for memory efficiency
class RegularPoint:
    def __init__(self, x, y):
        self.x, self.y = x, y

class SlottedPoint:
    __slots__ = ['x', 'y']
    def __init__(self, x, y):
        self.x, self.y = x, y

rp = RegularPoint(1, 2)
sp = SlottedPoint(1, 2)

print(f"\\nRegular point size: {sys.getsizeof(rp)} bytes")
print(f"Slotted point size: {sys.getsizeof(sp)} bytes")
print(f"Regular has __dict__: {hasattr(rp, '__dict__')}")
print(f"Slotted has __dict__: {hasattr(sp, '__dict__')}")`,
      solution: ['Initial refcount:', 'Regular point size:', 'Slotted point size:', 'Regular has __dict__: True', 'Slotted has __dict__: False'],
      quiz: [
        { question: 'What is a reference count?', options: ['The number of methods in a class', 'The number of variables pointing to an object', 'How many times a function has been called', 'The size of an object in bytes'], correct: 1, explanation: 'CPython tracks how many variables/containers point to each object. When the count reaches 0, the memory is freed immediately. gc handles circular references that refcounting misses.' },
        { question: 'What does __slots__ do?', options: ['Prevents subclassing', 'Replaces __dict__ with a fixed set of attributes, saving memory', 'Makes attributes immutable', 'Speeds up method calls'], correct: 1, explanation: 'By default, each instance has a __dict__ (a hash map) for its attributes — about 200 bytes overhead. __slots__ replaces this with a compact fixed array, saving ~40-60% memory per instance for large object counts.' },
        { question: 'When does Python\'s garbage collector run beyond refcounting?', options: ['Never — refcounting handles everything', 'To handle circular references that refcounting cannot detect', 'Every 60 seconds', 'When memory usage exceeds a threshold'], correct: 1, explanation: 'Refcounting cannot detect circular references (A → B → A). CPython\'s cyclic gc uses a generational mark-and-sweep algorithm to detect and free these cycles.' },
      ]
    },

    {
      id: 'a06', level: 'advanced', num: 6,
      title: 'CPython Internals',
      subtitle: 'Bytecode, dis module, GIL mechanics',
      duration: 90,
      content: `
        <h3>From source to bytecode</h3>
        <p>Python source → AST → bytecode → CPython VM. You can inspect this chain with <code>dis</code> and <code>ast</code>.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">bytecode.py</span></div><pre><span class="c-keyword">import</span> dis

<span class="c-keyword">def</span> <span class="c-fn">add</span>(a, b): <span class="c-keyword">return</span> a + b

dis.dis(add)
<span class="c-comment"># LOAD_FAST  0 (a)</span>
<span class="c-comment"># LOAD_FAST  1 (b)</span>
<span class="c-comment"># BINARY_OP  0 (+)</span>
<span class="c-comment"># RETURN_VALUE</span>

<span class="c-fn">print</span>(add.__code__.co_varnames)
<span class="c-fn">print</span>(add.__code__.co_consts)</pre></div>`,
      starter: `import dis
import ast

def fibonacci(n):
    if n < 2:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# Inspect bytecode
print("=== Bytecode for fibonacci() ===")
dis.dis(fibonacci)

# Inspect code object attributes
code = fibonacci.__code__
print(f"\\n=== Code Object Attributes ===")
print(f"Name:           {code.co_name}")
print(f"Arguments:      {code.co_varnames[:code.co_argcount]}")
print(f"Local vars:     {code.co_varnames}")
print(f"Constants:      {code.co_consts}")
print(f"Stack depth:    {code.co_stacksize}")

# Parse AST
source = """
def greet(name):
    return f"Hello, {name}!"
"""
tree = ast.parse(source)
print(f"\\n=== AST for greet() ===")
print(ast.dump(tree, indent=2))`,
      solution: ['=== Bytecode for fibonacci() ===', 'LOAD_FAST', '=== Code Object Attributes ===', 'Name:           fibonacci', '=== AST for greet() ==='],
      quiz: [
        { question: 'What does dis.dis() show you?', options: ['The source code of a function', 'The CPython bytecode instructions for a function', 'Memory usage of a function', 'The call stack'], correct: 1, explanation: 'dis.dis() disassembles Python functions into their bytecode instructions — the low-level operations the CPython VM executes. Useful for understanding what Python actually does under the hood.' },
        { question: 'What is the GIL and why does it exist?', options: ['A security feature to prevent code injection', 'A lock ensuring one thread executes Python bytecode at a time — simplifies CPython\'s memory model', 'A garbage collector', 'A module import lock'], correct: 1, explanation: 'The GIL simplifies CPython\'s implementation — reference counting is not thread-safe without a global lock. It was pragmatic but now limits CPU parallelism. Projects like nogil CPython and PyPy aim to remove it.' },
        { question: 'What is a code object in Python?', options: ['The source file of a module', 'An immutable object storing bytecode, constants, and variable names for a function', 'A compiled .pyc file', 'The result of exec()'], correct: 1, explanation: 'func.__code__ is a code object containing the compiled bytecode, constant pool (co_consts), variable names (co_varnames), and other metadata. It\'s what the VM actually executes.' },
      ]
    },

    {
      id: 'a07', level: 'advanced', num: 7,
      title: 'Design Patterns',
      subtitle: 'Singleton, factory, observer, strategy in Python',
      duration: 80,
      content: `
        <h3>Pythonic patterns</h3>
        <p>Design patterns from GoF still apply in Python, but implementations are often cleaner due to first-class functions and dynamic typing.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">observer.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">EventBus</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self):
        self._listeners = {}
    <span class="c-keyword">def</span> <span class="c-fn">on</span>(self, event, cb):
        self._listeners.setdefault(event, []).append(cb)
    <span class="c-keyword">def</span> <span class="c-fn">emit</span>(self, event, data=<span class="c-keyword">None</span>):
        <span class="c-keyword">for</span> cb <span class="c-keyword">in</span> self._listeners.get(event, []):
            cb(data)

bus = EventBus()
bus.on(<span class="c-string">"login"</span>, <span class="c-keyword">lambda</span> u: <span class="c-fn">print</span>(<span class="c-string">f"Welcome, </span>{u}<span class="c-string">"</span>))
bus.emit(<span class="c-string">"login"</span>, <span class="c-string">"Alice"</span>)</pre></div>`,
      starter: `# Strategy Pattern — swap algorithms at runtime
from abc import ABC, abstractmethod

class SortStrategy(ABC):
    @abstractmethod
    def sort(self, data: list) -> list: ...

class BubbleSort(SortStrategy):
    def sort(self, data):
        d = data.copy()
        n = len(d)
        for i in range(n):
            for j in range(n-i-1):
                if d[j] > d[j+1]:
                    d[j], d[j+1] = d[j+1], d[j]
        return d

class PythonSort(SortStrategy):
    def sort(self, data):
        return sorted(data)

class Sorter:
    def __init__(self, strategy: SortStrategy):
        self._strategy = strategy

    def sort(self, data):
        return self._strategy.sort(data)

    def set_strategy(self, strategy):
        self._strategy = strategy

# Observer Pattern
class EventBus:
    def __init__(self):
        self._listeners = {}

    def on(self, event, callback):
        self._listeners.setdefault(event, []).append(callback)

    def emit(self, event, data=None):
        for cb in self._listeners.get(event, []):
            cb(data)

data = [5, 3, 1, 4, 2]
sorter = Sorter(BubbleSort())
print("Bubble sort:", sorter.sort(data))
sorter.set_strategy(PythonSort())
print("Python sort:", sorter.sort(data))

bus = EventBus()
bus.on("user.login", lambda u: print(f"Log: {u} logged in"))
bus.on("user.login", lambda u: print(f"Email: Welcome {u}!"))
bus.emit("user.login", "Alice")`,
      solution: ['Bubble sort: [1, 2, 3, 4, 5]', 'Python sort: [1, 2, 3, 4, 5]', 'Log: Alice logged in', 'Email: Welcome Alice!'],
      quiz: [
        { question: 'What problem does the Strategy pattern solve?', options: ['Creating objects without specifying their class', 'Encapsulating interchangeable algorithms so they can be swapped at runtime', 'Ensuring only one instance exists', 'Notifying objects about events'], correct: 1, explanation: 'Strategy encapsulates each algorithm in its own class. The context (Sorter) delegates to the strategy. You can swap algorithms without changing the context — open/closed principle.' },
        { question: 'What pattern does Python\'s functools.lru_cache implement?', options: ['Factory', 'Observer', 'Memoization (a form of the Proxy/Decorator pattern)', 'Singleton'], correct: 2, explanation: 'lru_cache is a decorator (Decorator pattern) that adds memoization (Proxy pattern). It intercepts function calls and returns cached results for repeated inputs.' },
        { question: 'How does Python\'s duck typing affect design patterns?', options: ['Makes them impossible to implement', 'Often eliminates the need for formal interfaces — any object with the right methods works', 'Requires abstract base classes for all patterns', 'Slows down pattern implementation'], correct: 1, explanation: 'In Java, Strategy requires an interface. In Python, any object with a sort() method works as a strategy. You can often just pass a function instead of creating a whole class hierarchy.' },
      ]
    },

    {
      id: 'a08', level: 'advanced', num: 8,
      title: 'functools and itertools',
      subtitle: 'partial, reduce, chain, groupby, product',
      duration: 70,
      content: `
        <h3>functools</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">functools_demo.py</span></div><pre><span class="c-keyword">from</span> functools <span class="c-keyword">import</span> partial, reduce, cached_property

<span class="c-comment"># partial: freeze some arguments</span>
<span class="c-keyword">def</span> <span class="c-fn">power</span>(base, exp): <span class="c-keyword">return</span> base ** exp
square = partial(power, exp=<span class="c-num">2</span>)
cube   = partial(power, exp=<span class="c-num">3</span>)
<span class="c-fn">print</span>(square(<span class="c-num">5</span>), cube(<span class="c-num">3</span>))  <span class="c-comment"># 25 27</span>

<span class="c-comment"># cached_property: computed once, cached</span>
<span class="c-keyword">class</span> <span class="c-fn">Circle</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, r): self.r = r
    @cached_property
    <span class="c-keyword">def</span> <span class="c-fn">area</span>(self):
        <span class="c-keyword">import</span> math
        <span class="c-keyword">return</span> math.pi * self.r ** <span class="c-num">2</span></pre></div>`,
      starter: `from functools import partial, reduce, cached_property
from itertools import chain, groupby, islice, product, combinations

# functools.partial
def multiply(a, b): return a * b
double = partial(multiply, b=2)
triple = partial(multiply, b=3)
print("double(7):", double(7))
print("triple(7):", triple(7))

# itertools.chain — flatten
nested = [[1,2],[3,4],[5,6]]
flat = list(chain.from_iterable(nested))
print("Chained:", flat)

# itertools.groupby — group sorted data
data = [
    {"name": "Alice", "dept": "eng"},
    {"name": "Bob",   "dept": "eng"},
    {"name": "Carol", "dept": "hr"},
    {"name": "Dave",  "dept": "hr"},
]
print("By department:")
for dept, members in groupby(data, key=lambda x: x["dept"]):
    names = [m["name"] for m in members]
    print(f"  {dept}: {names}")

# itertools.product — cartesian product
suits = ["♠", "♥"]
ranks = ["A", "K", "Q"]
cards = list(product(ranks, suits))
print("Cards:", [f"{r}{s}" for r, s in cards])`,
      solution: ['double(7): 14', 'triple(7): 21', 'Chained: [1, 2, 3, 4, 5, 6]', 'By department:', 'eng: [\'Alice\', \'Bob\']'],
      quiz: [
        { question: 'What does functools.partial do?', options: ['Partially runs a function', 'Creates a new function with some arguments pre-filled', 'Splits a function into parts', 'Memoizes a function'], correct: 1, explanation: 'partial(func, *args, **kwargs) returns a new callable with those arguments pre-applied. double = partial(multiply, b=2) lets you call double(7) instead of multiply(7, 2).' },
        { question: 'What does itertools.groupby require before grouping?', options: ['A sorted iterable', 'Nothing — it groups unsorted data automatically', 'A dict input', 'A key of type int'], correct: 0, explanation: 'groupby groups consecutive elements with the same key. If the data is not sorted by the key first, you\'ll get multiple groups for the same key. Always sort by the grouping key first.' },
        { question: 'What does itertools.chain.from_iterable do?', options: ['Creates a chain of functions', 'Flattens one level of nesting from an iterable of iterables', 'Chains multiple generators', 'Repeats an iterable infinitely'], correct: 1, explanation: 'chain.from_iterable([[1,2],[3,4]]) yields 1,2,3,4 — it flattens one level. Equivalent to (x for lst in nested for x in lst) but more memory-efficient.' },
      ]
    },

    {
      id: 'a09', level: 'advanced', num: 9,
      title: 'Data Structures from Scratch',
      subtitle: 'Linked list, binary tree, hash map',
      duration: 120,
      content: `
        <h3>Why implement from scratch?</h3>
        <p>Understanding how data structures work internally — not just their API — makes you a better programmer. You'll understand Big O, when to use which structure, and how Python's own list and dict work.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">linked_list.py</span></div><pre><span class="c-keyword">class</span> <span class="c-fn">Node</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self, val):
        self.val = val
        self.next = <span class="c-keyword">None</span>

<span class="c-keyword">class</span> <span class="c-fn">LinkedList</span>:
    <span class="c-keyword">def</span> <span class="c-fn">__init__</span>(self): self.head = <span class="c-keyword">None</span>

    <span class="c-keyword">def</span> <span class="c-fn">append</span>(self, val):
        node = Node(val)
        <span class="c-keyword">if not</span> self.head:
            self.head = node; <span class="c-keyword">return</span>
        cur = self.head
        <span class="c-keyword">while</span> cur.next: cur = cur.next
        cur.next = node</pre></div>`,
      starter: `# Linked List
class Node:
    def __init__(self, val):
        self.val = val
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def append(self, val):
        node = Node(val)
        if not self.head:
            self.head = node
            return
        cur = self.head
        while cur.next:
            cur = cur.next
        cur.next = node

    def to_list(self):
        result, cur = [], self.head
        while cur:
            result.append(cur.val)
            cur = cur.next
        return result

    def reverse(self):
        prev, cur = None, self.head
        while cur:
            nxt = cur.next
            cur.next = prev
            prev = cur
            cur = nxt
        self.head = prev

# Binary Search Tree
class BSTNode:
    def __init__(self, val):
        self.val = val
        self.left = self.right = None

class BST:
    def __init__(self): self.root = None

    def insert(self, val):
        def _insert(node, val):
            if not node: return BSTNode(val)
            if val < node.val: node.left = _insert(node.left, val)
            elif val > node.val: node.right = _insert(node.right, val)
            return node
        self.root = _insert(self.root, val)

    def inorder(self):
        result = []
        def _inorder(node):
            if not node: return
            _inorder(node.left)
            result.append(node.val)
            _inorder(node.right)
        _inorder(self.root)
        return result

ll = LinkedList()
for v in [3, 1, 4, 1, 5, 9, 2, 6]:
    ll.append(v)
print("Linked list:", ll.to_list())
ll.reverse()
print("Reversed:", ll.to_list())

bst = BST()
for v in [5, 3, 8, 1, 4, 7, 9]:
    bst.insert(v)
print("BST inorder (sorted):", bst.inorder())`,
      solution: ['Linked list: [3, 1, 4, 1, 5, 9, 2, 6]', 'Reversed: [6, 2, 9, 5, 1, 4, 1, 3]', 'BST inorder (sorted): [1, 3, 4, 5, 7, 8, 9]'],
      quiz: [
        { question: 'What is the time complexity of appending to a singly linked list with no tail pointer?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correct: 2, explanation: 'Without a tail pointer, you must traverse the entire list to find the last node. This is O(n). With a tail pointer (tracking the last node), append becomes O(1).' },
        { question: 'What does BST inorder traversal produce?', options: ['Random order', 'The values in sorted (ascending) order', 'Insertion order', 'Reverse sorted order'], correct: 1, explanation: 'Inorder traversal of a BST visits: left subtree → node → right subtree. Since BST property ensures left < node < right, this produces values in ascending sorted order.' },
        { question: 'What is the average time complexity of insertion in a BST?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correct: 1, explanation: 'For a balanced BST, insertion is O(log n) — you halve the search space at each step. For a degenerate BST (inserting sorted data), it degrades to O(n) because the tree becomes a linked list.' },
      ]
    },

    {
      id: 'a10', level: 'advanced', num: 10,
      title: 'Algorithms',
      subtitle: 'Sorting, searching, dynamic programming, Big O',
      duration: 120,
      content: `
        <h3>Big O notation</h3>
        <p>Big O describes how an algorithm's time or space grows as input size grows. O(1) is constant, O(log n) is binary search, O(n) is linear scan, O(n log n) is efficient sorting, O(n²) is naive sorting.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">sorting.py</span></div><pre><span class="c-keyword">def</span> <span class="c-fn">merge_sort</span>(arr):
    <span class="c-keyword">if</span> <span class="c-fn">len</span>(arr) <= <span class="c-num">1</span>: <span class="c-keyword">return</span> arr
    mid = <span class="c-fn">len</span>(arr) // <span class="c-num">2</span>
    left  = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    <span class="c-keyword">return</span> merge(left, right)

<span class="c-keyword">def</span> <span class="c-fn">merge</span>(l, r):
    result, i, j = [], <span class="c-num">0</span>, <span class="c-num">0</span>
    <span class="c-keyword">while</span> i < <span class="c-fn">len</span>(l) <span class="c-keyword">and</span> j < <span class="c-fn">len</span>(r):
        <span class="c-keyword">if</span> l[i] <= r[j]: result.append(l[i]); i += <span class="c-num">1</span>
        <span class="c-keyword">else</span>: result.append(r[j]); j += <span class="c-num">1</span>
    <span class="c-keyword">return</span> result + l[i:] + r[j:]</pre></div>`,
      starter: `# Classic algorithms

# 1. Merge Sort — O(n log n)
def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr) // 2
    return merge(merge_sort(arr[:mid]), merge_sort(arr[mid:]))

def merge(left, right):
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]: result.append(left[i]); i += 1
        else: result.append(right[j]); j += 1
    return result + left[i:] + right[j:]

# 2. Binary Search — O(log n)
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1

# 3. Dynamic programming: coin change
def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for x in range(coin, amount + 1):
            dp[x] = min(dp[x], dp[x - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1

data = [38, 27, 43, 3, 9, 82, 10]
print("Unsorted:", data)
print("Sorted:  ", merge_sort(data))

sorted_data = list(range(0, 100, 5))
idx = binary_search(sorted_data, 45)
print(f"Binary search for 45: index {idx}")

print(f"Coins [1,5,10,25] for 41 cents: {coin_change([1,5,10,25], 41)} coins")`,
      solution: ['Unsorted: [38, 27, 43, 3, 9, 82, 10]', 'Sorted:   [3, 9, 10, 27, 38, 43, 82]', 'Binary search for 45: index 9', 'coins'],
      quiz: [
        { question: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], correct: 1, explanation: 'Binary search halves the search space each step. For n=1000, it takes at most 10 comparisons (log₂1000 ≈ 10). Requires a sorted array.' },
        { question: 'What is dynamic programming?', options: ['Programming with dynamic types', 'Breaking a problem into overlapping subproblems and caching results to avoid recomputation', 'A parallel programming technique', 'Using Python dictionaries for all algorithms'], correct: 1, explanation: 'DP solves problems by building up solutions to subproblems. The coin change problem: dp[amount] = 1 + dp[amount - coin]. Store results in a table to avoid exponential recomputation.' },
        { question: 'Why is merge sort preferred over bubble sort for large datasets?', options: ['Merge sort uses less memory', 'Merge sort is O(n log n) while bubble sort is O(n²)', 'Bubble sort cannot handle duplicates', 'Merge sort is simpler to implement'], correct: 1, explanation: 'For n=10000, bubble sort does ~50,000,000 comparisons vs merge sort\'s ~130,000. O(n²) becomes impractical for large n. Python\'s built-in sort uses Timsort — a hybrid merge/insertion sort.' },
      ]
    },

    {
      id: 'a11', level: 'advanced', num: 11,
      title: 'Working with Databases',
      subtitle: 'sqlite3, SQLAlchemy basics, ORM patterns',
      duration: 80,
      content: `
        <h3>sqlite3 — the built-in option</h3>
        <p>Python ships with sqlite3 — no install needed. Perfect for small projects, local tools, and learning SQL.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">sqlite_demo.py</span></div><pre><span class="c-keyword">import</span> sqlite3

conn = sqlite3.connect(<span class="c-string">":memory:"</span>)
cur = conn.cursor()
cur.execute(<span class="c-string">"""
    CREATE TABLE users (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        age INTEGER
    )
"""</span>)
cur.execute(<span class="c-string">"INSERT INTO users VALUES (?, ?, ?)"</span>, (<span class="c-num">1</span>, <span class="c-string">"Alice"</span>, <span class="c-num">30</span>))
conn.commit()</pre></div>`,
      starter: `import sqlite3

# In-memory database for the demo
conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row  # rows act like dicts
cur = conn.cursor()

# Create tables
cur.executescript("""
    CREATE TABLE users (
        id   INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age  INTEGER
    );
    CREATE TABLE posts (
        id      INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER REFERENCES users(id),
        title   TEXT NOT NULL,
        body    TEXT
    );
""")

# Insert data
users = [("Alice", 30), ("Bob", 25), ("Carol", 35)]
cur.executemany("INSERT INTO users (name, age) VALUES (?, ?)", users)

posts = [
    (1, "Hello World", "My first post"),
    (1, "Python Tips", "Use list comprehensions"),
    (2, "SQL basics",  "Always parameterize queries"),
]
cur.executemany("INSERT INTO posts (user_id, title, body) VALUES (?, ?, ?)", posts)
conn.commit()

# Query with JOIN
print("Posts by user:")
cur.execute("""
    SELECT u.name, p.title
    FROM posts p
    JOIN users u ON p.user_id = u.id
    ORDER BY u.name
""")
for row in cur.fetchall():
    print(f"  {row['name']}: {row['title']}")

# Aggregate
cur.execute("SELECT COUNT(*) as count, AVG(age) as avg_age FROM users")
row = cur.fetchone()
print(f"\\nUsers: {row['count']}, avg age: {row['avg_age']:.1f}")`,
      solution: ['Posts by user:', 'Alice: Hello World', 'Alice: Python Tips', 'Bob: SQL basics', 'Users: 3'],
      quiz: [
        { question: 'Why should you always use parameterized queries (?) in SQLite?', options: ['They run faster', 'They prevent SQL injection attacks', 'They are required by sqlite3', 'They automatically format values'], correct: 1, explanation: 'Never build SQL strings with f-strings or % formatting — a user could inject malicious SQL. Parameterized queries (cur.execute("SELECT ... WHERE name=?", (name,))) safely escape all values.' },
        { question: 'What does sqlite3.Row allow you to do?', options: ['Use SQLite in multiple threads', 'Access row data by column name like a dict', 'Create read-only connections', 'Batch insert operations'], correct: 1, explanation: 'Setting conn.row_factory = sqlite3.Row makes query results accessible by column name (row["name"]) instead of just index (row[0]). Much more readable.' },
        { question: 'What is an ORM?', options: ['A type of database', 'Object-Relational Mapper — maps database tables to Python classes', 'An SQL optimization tool', 'A connection pool manager'], correct: 1, explanation: 'An ORM lets you work with database records as Python objects. SQLAlchemy\'s ORM: User.query.filter_by(name="Alice").first() instead of raw SQL. Tradeoff: convenience vs control.' },
      ]
    },

    {
      id: 'a12', level: 'advanced', num: 12,
      title: 'REST API Consumption',
      subtitle: 'requests, httpx, async HTTP, auth patterns',
      duration: 70,
      content: `
        <h3>Making HTTP requests</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">requests_demo.py</span></div><pre><span class="c-keyword">import</span> requests

<span class="c-comment"># GET</span>
r = requests.get(<span class="c-string">"https://api.example.com/users/1"</span>)
<span class="c-fn">print</span>(r.status_code)  <span class="c-comment"># 200</span>
<span class="c-fn">print</span>(r.json())

<span class="c-comment"># POST with auth</span>
r = requests.post(
    <span class="c-string">"https://api.example.com/users"</span>,
    json={<span class="c-string">"name"</span>: <span class="c-string">"Alice"</span>},
    headers={<span class="c-string">"Authorization"</span>: <span class="c-string">"Bearer TOKEN"</span>},
    timeout=<span class="c-num">5</span>
)</pre></div>
        <div class="callout tip"><strong>Always set a timeout.</strong> A missing timeout can cause your program to hang indefinitely if a server is slow or unreachable.</div>`,
      starter: `import json
import urllib.request
import urllib.error

# Using urllib (built-in) to simulate API calls
# In production, use requests or httpx

def fetch_json(url, timeout=5):
    """Fetch JSON from a URL."""
    try:
        with urllib.request.urlopen(url, timeout=timeout) as response:
            return json.loads(response.read())
    except urllib.error.HTTPError as e:
        return {"error": f"HTTP {e.code}: {e.reason}"}
    except urllib.error.URLError as e:
        return {"error": f"URL error: {e.reason}"}
    except Exception as e:
        return {"error": str(e)}

# Simulate API responses (mocked for browser demo)
def mock_api(endpoint):
    """Simulate API responses."""
    data = {
        "/users": [
            {"id": 1, "name": "Alice", "email": "alice@example.com"},
            {"id": 2, "name": "Bob",   "email": "bob@example.com"},
        ],
        "/users/1": {"id": 1, "name": "Alice", "posts": 5},
        "/posts":   [{"id": 1, "title": "Hello", "user_id": 1}],
    }
    return data.get(endpoint, {"error": "404 Not Found"})

# Simulate GET /users
users = mock_api("/users")
print("GET /users:")
for u in users:
    print(f"  {u['id']}: {u['name']} ({u['email']})")

# Simulate GET /users/1
user = mock_api("/users/1")
print(f"\\nGET /users/1: {json.dumps(user, indent=2)}")

# Error handling pattern
result = mock_api("/nonexistent")
if "error" in result:
    print(f"\\nError: {result['error']}")`,
      solution: ['GET /users:', '1: Alice (alice@example.com)', 'GET /users/1:', '"name": "Alice"', 'Error: 404 Not Found'],
      quiz: [
        { question: 'Why should you always set a timeout in requests?', options: ['It is required by the requests library', 'Without a timeout the program can hang indefinitely if the server is unresponsive', 'It improves API performance', 'It reduces bandwidth usage'], correct: 1, explanation: 'TCP connections can stall for minutes. Without a timeout, your program hangs. Always pass timeout=N seconds to requests.get/post. Catch requests.exceptions.Timeout to handle it.' },
        { question: 'What HTTP status code range indicates success?', options: ['100-199', '200-299', '300-399', '400-499'], correct: 1, explanation: '200-299 are success codes. 200=OK, 201=Created, 204=No Content. 400-499 are client errors. 500-599 are server errors. Always check r.status_code or call r.raise_for_status().' },
        { question: 'What is a Bearer token?', options: ['A username and password', 'An authentication scheme where the token is sent in the Authorization header', 'A cookie', 'An API key in the URL'], correct: 1, explanation: 'Bearer tokens are used in OAuth 2.0 and JWT authentication. The header is: Authorization: Bearer <token>. The server validates the token on each request.' },
      ]
    },

    {
      id: 'a13', level: 'advanced', num: 13,
      title: 'Web Frameworks: Flask & FastAPI',
      subtitle: 'Routing, middleware, request/response',
      duration: 90,
      content: `
        <h3>Flask</h3>
        <p>Flask is a micro-framework — minimal core, huge ecosystem. You bring the structure.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">flask_app.py</span></div><pre><span class="c-keyword">from</span> flask <span class="c-keyword">import</span> Flask, jsonify, request

app = Flask(__name__)
users = {<span class="c-num">1</span>: {<span class="c-string">"name"</span>: <span class="c-string">"Alice"</span>}}

@app.route(<span class="c-string">"/users/&lt;int:user_id&gt;"</span>)
<span class="c-keyword">def</span> <span class="c-fn">get_user</span>(user_id):
    user = users.get(user_id)
    <span class="c-keyword">if not</span> user: <span class="c-keyword">return</span> jsonify({<span class="c-string">"error"</span>: <span class="c-string">"Not found"</span>}), <span class="c-num">404</span>
    <span class="c-keyword">return</span> jsonify(user)</pre></div>
        <h3>FastAPI</h3>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">fastapi_app.py</span></div><pre><span class="c-keyword">from</span> fastapi <span class="c-keyword">import</span> FastAPI
<span class="c-keyword">from</span> pydantic <span class="c-keyword">import</span> BaseModel

app = FastAPI()

<span class="c-keyword">class</span> <span class="c-fn">User</span>(BaseModel):
    name: str
    age: int

@app.post(<span class="c-string">"/users"</span>)
<span class="c-keyword">async def</span> <span class="c-fn">create_user</span>(user: User):
    <span class="c-keyword">return</span> {<span class="c-string">"id"</span>: <span class="c-num">1</span>, **user.dict()}</pre></div>`,
      starter: `# We'll simulate a mini-framework to demonstrate routing concepts

from typing import Callable, Dict, Any
import json

class MiniFlask:
    """A toy web framework to demonstrate routing concepts."""

    def __init__(self):
        self.routes: Dict[str, Callable] = {}

    def route(self, path):
        """Decorator to register a route."""
        def decorator(func):
            self.routes[path] = func
            return func
        return decorator

    def handle(self, method, path, body=None):
        """Simulate handling an HTTP request."""
        handler = self.routes.get(path)
        if handler is None:
            return {"status": 404, "body": {"error": f"No route for {path}"}}
        result = handler(body) if body else handler()
        return {"status": 200, "body": result}

app = MiniFlask()
db = {1: {"name": "Alice", "age": 30}, 2: {"name": "Bob", "age": 25}}

@app.route("/users")
def get_users():
    return {"users": list(db.values()), "count": len(db)}

@app.route("/users/1")
def get_user_1():
    return db.get(1, {"error": "Not found"})

@app.route("/health")
def health():
    return {"status": "ok", "version": "1.0.0"}

# Simulate requests
for path in ["/users", "/users/1", "/health", "/missing"]:
    response = app.handle("GET", path)
    status = response["status"]
    body = json.dumps(response["body"], indent=2)
    print(f"GET {path} -> {status}")
    print(f"  {body[:80]}...")
    print()`,
      solution: ['GET /users -> 200', 'GET /users/1 -> 200', 'GET /health -> 200', 'GET /missing -> 404'],
      quiz: [
        { question: 'What is the main difference between Flask and FastAPI?', options: ['Flask is Python 2 only', 'FastAPI is async-first with built-in type validation via Pydantic; Flask is synchronous by default', 'Flask requires more code', 'FastAPI cannot handle file uploads'], correct: 1, explanation: 'FastAPI is built for async, uses Python type hints for automatic request validation and documentation generation (via Pydantic), and is significantly faster. Flask is simpler to start with and has a larger plugin ecosystem.' },
        { question: 'What does a route decorator do in Flask/FastAPI?', options: ['Creates a database table', 'Registers a URL path to a handler function', 'Validates request data', 'Handles authentication'], correct: 1, explanation: '@app.route("/users") or @app.get("/users") maps URL paths to Python functions. When a request matches the path, the framework calls the handler and returns the result as an HTTP response.' },
        { question: 'What HTTP method should a "create resource" endpoint use?', options: ['GET', 'POST', 'PUT', 'DELETE'], correct: 1, explanation: 'POST creates a new resource. GET retrieves. PUT/PATCH updates. DELETE removes. This is REST convention. FastAPI enforces this with separate @app.get, @app.post, @app.put decorators.' },
      ]
    },

    {
      id: 'a14', level: 'advanced', num: 14,
      title: 'Performance Profiling',
      subtitle: 'cProfile, timeit, memory profiling, optimization',
      duration: 75,
      content: `
        <h3>Measure first, optimize second</h3>
        <p>Never guess where your bottleneck is. Profile first. The slow part is almost never where you think it is.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">profiling.py</span></div><pre><span class="c-keyword">import</span> cProfile
<span class="c-keyword">import</span> timeit

<span class="c-comment"># cProfile: which functions take the most time?</span>
cProfile.run(<span class="c-string">'my_function()'</span>, sort=<span class="c-string">'cumulative'</span>)

<span class="c-comment"># timeit: benchmark a specific snippet</span>
t = timeit.timeit(
    stmt=<span class="c-string">'"-".join(str(n) for n in range(100))'</span>,
    number=<span class="c-num">10000</span>
)
<span class="c-fn">print</span>(<span class="c-string">f"10k runs: </span>{t:.3f}<span class="c-string">s"</span>)</pre></div>`,
      starter: `import timeit
import sys

# Benchmark different approaches

# 1. String concatenation vs join
def concat_loop(n):
    result = ""
    for i in range(n):
        result += str(i)
    return result

def join_method(n):
    return "".join(str(i) for i in range(n))

n = 1000
t_concat = timeit.timeit(lambda: concat_loop(n), number=1000)
t_join   = timeit.timeit(lambda: join_method(n), number=1000)
print(f"String concat (loop): {t_concat:.3f}s")
print(f"String join:          {t_join:.3f}s")
print(f"join is {t_concat/t_join:.1f}x faster")

# 2. List vs set membership test
import random
data_list = list(range(10000))
data_set  = set(range(10000))
lookups   = [random.randint(0, 20000) for _ in range(1000)]

t_list = timeit.timeit(lambda: all(x in data_list for x in lookups), number=100)
t_set  = timeit.timeit(lambda: all(x in data_set  for x in lookups), number=100)
print(f"\\nList membership: {t_list:.3f}s")
print(f"Set membership:  {t_set:.3f}s")
print(f"Set is {t_list/t_set:.0f}x faster")`,
      solution: ['String concat (loop):', 'String join:', 'join is', 'List membership:', 'Set membership:', 'Set is'],
      quiz: [
        { question: 'What does cProfile measure?', options: ['Memory usage per function', 'How many times each function was called and total time spent in each', 'Bytecode execution speed', 'Network latency'], correct: 1, explanation: 'cProfile instruments your code to track function call counts and cumulative/per-call time. Sort by cumulative to find the overall bottleneck; by tottime to find functions that are slow themselves.' },
        { question: 'Why is "x in set" faster than "x in list"?', options: ['Sets use C code; lists use Python', 'Set lookup is O(1) due to hashing; list lookup is O(n) linear scan', 'Sets are always smaller', 'Python caches set lookups'], correct: 1, explanation: 'Sets are hash tables. "x in set" computes hash(x) and checks one bucket — O(1). Lists must scan element by element — O(n). For membership testing with many lookups, always use a set.' },
        { question: 'What is the rule about optimization?', options: ['Always optimize from the start', 'Premature optimization is the root of all evil — profile first, optimize the actual bottleneck', 'Rewrite in C when Python is slow', 'Optimization only matters for algorithms'], correct: 1, explanation: 'Donald Knuth\'s quote. Most code isn\'t performance-critical. Optimizing the wrong part wastes time and makes code harder to read. Profile to find the real bottleneck, then optimize only that.' },
      ]
    },

    {
      id: 'a15', level: 'advanced', num: 15,
      title: 'Packaging and Publishing',
      subtitle: 'pyproject.toml, build, twine, PyPI',
      duration: 80,
      content: `
        <h3>Modern Python packaging</h3>
        <p>The ecosystem has standardised on <code>pyproject.toml</code>. Use <code>build</code> to create distribution packages and <code>twine</code> to upload to PyPI.</p>
        <div class="code-block"><div class="code-block-header"><span class="code-block-file">pyproject.toml</span></div><pre>[build-system]
requires = ["setuptools>=68", "wheel"]
build-backend = "setuptools.backends.legacy:build"

[project]
name = "my-package"
version = "0.1.0"
description = "My Python package"
requires-python = ">=3.10"
dependencies = ["requests>=2.28"]

[project.optional-dependencies]
dev = ["pytest", "mypy", "black"]

[project.scripts]
my-tool = "my_package.cli:main"</pre></div>
        <div class="callout tip"><strong>TestPyPI:</strong> Upload to test.pypi.org first to verify everything looks right before publishing to the real PyPI.</div>`,
      starter: `# Simulate a complete, publishable Python package

# Package structure:
# my_package/
#   __init__.py
#   core.py
#   cli.py
# tests/
#   test_core.py
# pyproject.toml
# README.md

# --- my_package/core.py ---
class Calculator:
    """A simple calculator — our publishable module."""

    def add(self, a: float, b: float) -> float:
        return a + b

    def subtract(self, a: float, b: float) -> float:
        return a - b

    def power(self, base: float, exp: float) -> float:
        return base ** exp

# --- tests/test_core.py ---
def run_tests():
    calc = Calculator()
    tests = [
        ("add", calc.add(2, 3) == 5),
        ("subtract", calc.subtract(10, 4) == 6),
        ("power", calc.power(2, 10) == 1024),
        ("negative add", calc.add(-1, -1) == -2),
    ]
    passed = sum(1 for _, ok in tests if ok)
    for name, ok in tests:
        status = "PASS" if ok else "FAIL"
        print(f"  [{status}] {name}")
    print(f"\\n{passed}/{len(tests)} tests passed")

# Simulate package metadata
metadata = {
    "name": "pylearn-calculator",
    "version": "1.0.0",
    "description": "A simple calculator package",
    "author": "PyLearn Student",
    "python_requires": ">=3.10",
    "license": "MIT",
}

print("Package:", metadata["name"], "v"+metadata["version"])
print("\\nTest results:")
run_tests()
print("\\nTo publish:")
print("  python -m build")
print("  twine upload dist/*")`,
      solution: ['Package: pylearn-calculator v1.0.0', 'Test results:', '[PASS] add', '[PASS] subtract', '4/4 tests passed', 'To publish:'],
      quiz: [
        { question: 'What is pyproject.toml used for?', options: ['Storing test results', 'Configuring the Python package build system, metadata, and dependencies', 'Defining environment variables', 'Storing application secrets'], correct: 1, explanation: 'pyproject.toml is the modern standard (PEP 518, 621) for Python project configuration. It replaces setup.py and setup.cfg. It specifies the build backend, package metadata, dependencies, and tool config (black, mypy, pytest).' },
        { question: 'What does "twine upload dist/*" do?', options: ['Builds the distribution files', 'Uploads the built package to PyPI', 'Installs the package locally', 'Runs tests before publishing'], correct: 1, explanation: 'twine securely uploads your built distribution files (wheel + sdist) to PyPI. After this, anyone can install your package with "pip install your-package".' },
        { question: 'What is the difference between a wheel (.whl) and an sdist (.tar.gz)?', options: ['No difference', 'Wheels are pre-built binary distributions; sdists are source distributions that are built on install', 'Wheels work only on Windows', 'sdists are the newer format'], correct: 1, explanation: 'A wheel is a pre-built package — pip installs it instantly without compilation. An sdist (source distribution) contains raw source code that pip must build locally. Always provide both.' },
      ]
    },

  ],

};

// ─── Helper functions ──────────────────────────────────
const LEVELS = ['beginner', 'intermediate', 'advanced'];

/** Get all lessons in order across all levels */
function allLessons() {
  return LEVELS.flatMap(lvl => CURRICULUM[lvl]);
}

/** Get a lesson by its id */
function getLessonById(id) {
  return allLessons().find(l => l.id === id) || null;
}

/** Get the next lesson after the given id */
function nextLesson(id) {
  const all = allLessons();
  const idx = all.findIndex(l => l.id === id);
  return idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
}

/** Get the previous lesson before the given id */
function prevLesson(id) {
  const all = allLessons();
  const idx = all.findIndex(l => l.id === id);
  return idx > 0 ? all[idx - 1] : null;
}

/** Count lessons per level */
function levelCount(level) {
  return CURRICULUM[level].length;
}
