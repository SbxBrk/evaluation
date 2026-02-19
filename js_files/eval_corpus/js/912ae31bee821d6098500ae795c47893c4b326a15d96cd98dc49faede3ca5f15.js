
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date();
FuzzerInjectionPoint(2);
const v2 = [-379.63557389864764,-9969.356563432724,1.7976931348623157e+308,7.635636502150863,1.0,-Infinity,1.075075513877374e+308];
FuzzerInjectionPoint(3);
const v3 = v2.toLocaleString();
FuzzerInjectionPoint(4);
const v4 = { __proto__: v2, type: v3 };
FuzzerInjectionPoint(5);
v4.push(v1);
FuzzerInjectionPoint(6);
JSON.parse(JSON.stringify(v4));
FuzzerInjectionPoint(7);