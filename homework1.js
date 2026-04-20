// task 1: 'number' + 3 + 3
'number' + 3 + 3
// 'number' + 3 -> string + number = concatenation = 'number3'
// 'number3' + 3 -> string + number = concatenation = 'number33'
// result:
'number33'

// task 2: null + 3
null + 3
// null -> converts to 0 in numeric operation
// 0 + 3 = 3
// result:
3

// task 3: 5 && "qwerty"
5 && "qwerty"
// 5 -> truthy value; && returns the second operand if the first is truthy
// result:
"qwerty"

// task 4: +'40' + +'2' + "hillel"
+'40' + +'2' + "hillel"
// +'40' -> unary + converts string to number = 40
// +'2' -> unary + converts string to number = 2
// 40 + 2 = 42 
// 42 + "hillel" -> number + string = concatenation = "42hillel"
// result:
"42hillel"

// task 5: '10' - 5 === 6
'10' - 5 === 6
// '10' - 5 -> string is converted to number → 10 - 5 = 5
// 5 === 6 -> strict comparison → false
// result:
false

// task 6: true + false
true + false
// true -> converts to 1 
// false -> converts to 0
// 1 + 0 = 1
// result:
1

// task 7: '4px' - 3
'4px' - 3
// '4px' -> cannot be fully converted to number = NaN
// NaN - 3 = NaN
// result:
NaN

// task 8: '4' - 3
'4' - 3
// '4' -> string is converted to number = 4
// 4 - 3 = 1
// result:
1

// task 9: '6' + 3 ** 0
'6' + 3 ** 0
// 3 ** 0 -> exponentiation = 1
// '6' + 1 -> string + number = concatenation = '61'
// result:
'61'

// task 10: 12 / '6'
12 / '6'
// '6' -> string is converted to number = 6
// 12 / 6 = 2
// result:
2

// task 11: '10' + (5 === 6)
'10' + (5 === 6)
// 5 === 6 -> strict comparison = false
// '10' + false -> string + boolean = boolean converts to string "false"
// result:
'10false'

// task 12: null == ''
null == ''
// == compares values with type coercion
// '' (empty string) is not converted to null
// result:
false

// task 13: 3 ** (9 / 3)
3 ** (9 / 3)
// (9 / 3) -> division = 3
// 3 ** 3 -> exponentiation = 3 * 3 * 3 = 27
// result:
27

// task 14: !!'false' == !!'true'
!!'false' == !!'true'
// !!'false' -> converts to boolean = true
// !!'true' -> converts to boolean = true
// true == true = true
// result:
true

// task 15: 0 || '0' && 1
0 || '0' && 1
// && has higher priority than ||
// '0' && 1 -> returns second operand because first is truthy = 1
// 0 -> falsy, so || returns the second operand → 1
// result:
1

// task 16: (+null == false) < 1
(+null == false) < 1
// +null -> unary + converts null to number = 0
// 0 == false -> false converts to 0 = 0 == 0 = true
// true -> converts to 1 in numeric comparison
// 1 < 1 = false
// result:
false

// task 17: false && true || true
false && true || true
// && has higher priority than ||
// false && true -> returns false
// false is falsy → || returns second operand = true
// result:
true

// task 18: false && (false || true)
false && (false || true)
// (false || true) -> false is falsy → || returns second operand = true
// false is falsy → && returns first operand = false
// result:
false

// task 19: (+null == false) < 1 ** 5
(+null == false) < 1 ** 5
// +null -> unary + converts null to number = 0
// 0 == false -> false converts to 0 → 0 == 0 = true
// 1 ** 5 -> exponentiation = 1
// true -> converts to 1 in numeric comparison
// 1 < 1 = false
// result:
false