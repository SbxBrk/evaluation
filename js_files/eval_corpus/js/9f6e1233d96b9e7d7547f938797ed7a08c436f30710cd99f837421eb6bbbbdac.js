
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[82] = "JE";
FuzzerInjectionPoint(3);
const v3 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(4);
const v4 = { __proto__: v2, ...v3 };
FuzzerInjectionPoint(5);
v4.unshift(v4);
FuzzerInjectionPoint(6);
const v6 = v4.toLocaleString();
FuzzerInjectionPoint(7);
v6.toLowerCase().localeCompare(v6);
FuzzerInjectionPoint(8);