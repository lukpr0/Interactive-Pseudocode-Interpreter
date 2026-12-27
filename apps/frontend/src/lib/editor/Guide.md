<div id="guide-container">

# General
Statements are separated by newlines.

## Variables and Assignments
Values can be assigned to variables like this.
Variables don't need to be declared explicitly. Just assign a value to an identifier, this will create the variable.
Identifiers can use letters, digits and underscores. They cannot start with a digit.

```
x := 123
```


# Data types
## Numbers
There are integers and floats
```
123 // Integer 
3.14 // Float
```
Addition, subtraction, multiplication and division are available with the operators +, -, * and /
```
x := 2 * (9-7)
y := 1 + (4+6)/5
```

Addition, subtraction and multiplication of integers result in integers.
Mixing floats and integers or dividing integers results in a float.
Integer division and modulo are possible with _div_ and _mod_

```
x := 7 div 4
y := 9 mod 5
```

Numbers can be compared using =, !=, &lt;, &gt;, &lt;=, &gt;=.

```
x := 1 < 2
x := 5 != 7
```
## Strings
Strings can be made with quotes
```
"Hello world"
```

Strings can be concatenated with +.

```
"Hello" + "world"
```

Strings can also be concatenated with other data types.

```
"Hello" + "world" + 123 + [4, 5, 6]
```

Equality and inequality of strings can be compared with = and !=.

```
"Hello" != "world"
```
## Booleans
Booleans using true and false
```
true 
false
```
Boolean values can be connected with _and_ and _or_.
```
a and b
x or y
```
A boolean value can be negated with _not_.
```
not a
```
## Nil
No value (aka. nil/null) with _nil_
```
nil
```
## Lists
There are lists
```
list := [1, 2, 3] 
list := [1, 0.5, "abc"] //Datatypes can be mixed 
```
Their elements can be accessed like this
```
x := list[2] 
list[1] := 3
```
## Objects
There are also objects
```
point := { 
    x: 5, 
    y: 2 
}
```
Their members can be accessed like this
```
point.x := 4 
y := point.y
```
## Sets
Sets can be created like this
```
X := { 1, 2, 3 }
```
Sets can hold any datatype. Even arrays, objects and sets. These shouldn't be mutated after being inserted into a set.
The usual set operators &#x2229;, &#x222A; and &#x2216; can be used.
The union (&#x222A;) of two sets can be computed using the keyword _union_.
```
X := { 1, 2, 3 } union { 3, 4 }
// X = { 1, 2, 3, 4 }
```
The intersection (&#x2229;) of two sets can be computed using the keyword _intersect_.
```
X := { 1, 2, 3 } intersect { 3, 4 }
// X = { 3 };
```
The difference (&#x2216;) of two sets can be computed using the \ Symbol.
```
X := { 1, 2, 3 } \\ { 3, 4 }
// X = { 1, 2 };
```
Sets can be queried for their elements using the keyword _in_
```
x := 2 in { 1, 2, 3 } //x = true
```

## Dictionaries

Dictionaries can be created using square brackets and comma-separated key-value-pairs.
In the key-value-pairs, key and value are separated using a colon :
```
dict := ["a": 1, "b": 2]
```
Any value can be used as a key. Though it is important, to not mutate values, that are used as a key, similar to entries of a set.
Also similar to arrays and sets, dictionaries can hold values of mixed types, both for keys and values.

You can access the elements of a dictionary with square brackets, as you can do with arrays.
```
dict["a"] = 5
print(dict["a"]) //5
```

As dictionaries use square brackets, like arrays, it is not possible to create an empty dictionary with this syntax.
For this reason the _Dict_ constructor exists.

```
dict := Dict()
```

## Tuples

Tuples can be created with comma separated lists wrapped in parentheses
```
t := (1, 2, 3)
```

Tuples can be unpacked with multiple comma separated identifiers on the left side.
The amount of identifiers and values in the tuple have to match exactly.
```
a, b := (1, 2)
```

This also works in for-loops.
```
for x, y in [(1, 2), (3, 4)] do
    ...
end
```


# Control structures
## If
If statements can be made like this
```
if condition then
    ...
end
```
An alternative path can be given with an else
```
if condition then
    ...
else
    ...
end
```
An else can also be followed by another if
```
if condition then
    ...
else if otherCondition then
    ...
else
    ...
end
```
## While
There are while loops.
```
while condition do
    ...
end
```
## Repeat-Until
There are repeat-until loops. They stop, when the condition turns true.
```
repeat
    ...
until condition
```
## For

And then there are for-loops
They need a name for the loop-variable and a range or an expression that evaluates to a array or set.
The upper limit can be either exclusive, like so:

```
for i in 0 .. 10 do
    ...
end
```

or inclusive, like so:

```
for i in 0 ..= 10 do
    ...
end
```
Arrays, sets and dictionaries can be iterated over like this
```
for i in [1, 2, 3] do
    ...
end
```
or
```
for i in { 1, 2, 3 } do
    ...
end
```
When iterating over dictionaries the value is a tuple of key and value. This way it is possible to iterate over dictionaries like this
```
for k, v in ["a": 1, "b": 2, "c": 3] do
    ...
end
```

## Jump-Statements

There are break and continue statements.
With break the loop is ended.
With continue the program will skip the rest of the current loop iteration

```
while true do
    break
end

while true do
    continue
end
```

# Functions

Functions can be made like this:

```
function myFunction(a, b)
    ...
end
```

Functions can return values using the return statement

```
function myFunction(a, b)
    return a + b
end
```

return can also be used without a value

```
function myFunction(a, b)
    return
end

x := myFunction(1, 2) // x = nil
```

Functions support uniform function call syntax (UFCS). This means functions can be called like methods of their first argument.

```
x.f()
// is the same as
f(x)
```

This feature is useful for things like this.

```
array := []
array.push(1)
```

Functions can be passed as arguments.
```
function twice(f, x)
  return f(f(x))
end

function f(x)
  return x*x
end
```

Functions create their own scope for variables and can not use variables from outside.
Functions themselves are global and can be used anywhere, even before they are defined.
If no value is returned, a function will evaluate to nil.
Functions can only be defined on the root scope.

# Built-in functions
There are some built in functions.
## Math
floor
```
floor(x)
```
computes the biggest integer number smaller than the input number
ceil
```
ceil(x)
```
computes the smallest integer number bigger than the input number
max
```
max(x, y)
```
returns the bigger of the two numbers x and y
min
```
min(x, y)
```
returns the smaller of the two numbers x and y
### sqrt
```
sqrt(x)
```
computes the square root of x
### pow
```
pow(b, e)
```
computes b exponentiated with e (b<sup>e</sup>)

### Trigonometrics

The trigonometric functions sin, cos and tan as well as their inverse functions arcsin, arccos, arctan.
```
sin(x)
cos(x)
tan(x)
arcsin(x)
arccos(x)
arctan(x)
```

### Random

The `random` function returns a random number between in the interval [0,1) (0 inclusive and 1 exclusive) 

```
x := random()
```

`randomInt` returns a random integer within to given inclusive bounds.
```
x := randomInt(1, 6)
```


## Array
### Array-constructor
```
Array(n, e)
```

Creates an array of length n populated with e.
Note: Arrays and objects are reference-types and thus will all be the same reference.

### len
```
len(a)
```
Returns the length of an array or string.
### push
```
push(a, e)
```
Adds an element e to the end of the array a
### pop
```
pop(a)
```
Removes the last element of array a and returns it.
### dequeue
```
dequeue(a)
```
Removes the first element of array a and returns it.

### join
```
join(array, separator)
```
Returns a string of the arrays elements concatenated separated by the separator string.

### reverse

Takes either an array or a string and returns it in reversed order
```
x := reverse([1,2,3])
//x = [3, 2, 1]
y := reverse("abc")
//y = "cba"
```

## String
### codepoint
```
codepoint(s)
```
Returns the Unicode-codepoint of the first character of the given string s
### char
```
char(c)
```
Returns the character encoded by a given Unicode-codepoint c

### substring
```
substring(string, start, end)
```
Returns the substring of parameter string within start and end index.

### split
```
split(string, delimiter)
```
Returns an array of substrings between occurences of the delimiter string.

### parse
Takes a string and tries to parse it as a number. Returns NaN if the string is not a valid number.
```
parse(string)
```

## Dictionary

### Dict
```
Dict()
```
Creates an empty dictionary.

### keys
```
keys(d)
```
Creates an array with the keys from a dictionary d.

### values 
```
values(d)
```
Creates an array with the keys from a dictionary d.

### delete
```
delete(d, element)
```
Deletes element from dictionary d.

## Print
```
print(x)
```
Outputs the given argument x

## Set

```
take(X)
```
Removes one element from set X and returns it.

# Constants

There are two constants available:
- `pi` the mathematical constant &pi; =  3.1415926535...
- `infinity` (&infin;)

These constants technically aren't constants, you're allowed to overwrite them.
However, these are not global values. The root scope and every function has their own instance.

```
function indiana()
    pi := 3.2
    print(pi)
end

indiana()
print(pi)

// prints:
// 3.2
// 3.141592653589793
```


# Graphs
Graphs can be drawn in the panel right of the code editor.
A graph gets automatically drawn, if the root scope contains a variable called graph, that follows a specific layout.
Possible layouts are:
- dictionary of dictionaries
- dictionary of arrays (adjacency list)
- dictionary of sets (adjacency set)
- arrays of tuples (edge list)
- set of tuples (edge set)
- array of arrays (adjacency matrix)

The nodes must be identified with a string or an integer.
Edge list and set have to contain tuples of the node names. A third entry to the tuple can be used for edge weights.
In an adjacency matrix, 0-values get interpreted as no edge.
```
// dictionary of dictionaries
graph := [
    "A": ["B": 1, "D": 2],
    "B": ["C": 2],
    "C": ["A": 1],
    "D": Dict()
]

// adjacency list
graph := [
    "A": ["B", "D"],
    "B": ["C"],
    "C": ["A"],
    "D": Dict()
]
// adjacency set
graph := [
    "A": {"B", "D"},
    "B": {"C"},
    "C": {"A"},
    "D": Dict()
]

// edge list
graph := [("A", "B"), ("A", "D"), ("B", "C"), ("C", "A")]

// weighted edge list
graph := [("A", "B", 1), ("A", "D", 2), ("B", "C", 2), ("C", "A", 1)]

// edge set
graph := {("A", "B"), ("A", "D"), ("B", "C"), ("C", "A")}

// weighted edge set
graph := {("A", "B", 1), ("A", "D", 2), ("B", "C", 2), ("C", "A", 1)}

// adjacency matrix
graph := [
    [0, 1, 0, 2],
    [0, 0, 2, 0],
    [2, 0, 0, 0],
    [0, 0, 0, 0]
]
```

Nodes and edges can be colored. This can be done using a dictionary named `colors`.
The keys to this dictionary are either names of nodes or tuples of names of nodes for edges.
The value for the color can be any CSS color value.

```
colors := [
    "A": "red",
    "B": "#4040FF"
    ("A", "B"): "#0F7"
]
```

</div>
<style>
    #guide-container {
        margin: 2vh;
    }
    
    pre.language-undefined {
        border: 1px solid var(--border);
        margin-top: 1vh;
        margin-bottom: 1vh;
        padding: 1vh;
        display: block;
    }
</style>