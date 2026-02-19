
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(6);
FuzzerInjectionPoint(2);
const v5 = Array(122);
FuzzerInjectionPoint(3);
const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(4);
const v8 = ({ __proto__: v5, ...v6 }).toLocaleString();
FuzzerInjectionPoint(5);
v8.anchor(v8).includes(v2);
FuzzerInjectionPoint(6);