
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.random();
FuzzerInjectionPoint(2);
const v4 = Array();
FuzzerInjectionPoint(3);
v4[114] = true;
FuzzerInjectionPoint(4);
const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
({ __proto__: v4, ...v5 }).toLocaleString().match(v2);
FuzzerInjectionPoint(6);