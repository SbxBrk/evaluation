
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(182);
FuzzerInjectionPoint(2);
const v5 = Array(122);
FuzzerInjectionPoint(3);
const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(4);
const v7 = { __proto__: v5, ...v6 };
FuzzerInjectionPoint(5);
v7.toLocaleString(Array, v5, v5, v5, v7).includes(v2);
FuzzerInjectionPoint(6);