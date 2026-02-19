
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(15);
FuzzerInjectionPoint(2);
v3[95] = 15;
FuzzerInjectionPoint(3);
const v4 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(4);
const v5 = { __proto__: v3, ...v4 };
FuzzerInjectionPoint(5);
const v6 = v5.toLocaleString(122, v4, v5, 122, 15);
FuzzerInjectionPoint(6);
const v7 = Array(122);
FuzzerInjectionPoint(7);
v7[76] = v4;
FuzzerInjectionPoint(8);
v7[39] = v6;
FuzzerInjectionPoint(9);
v7[73] = v7;
FuzzerInjectionPoint(10);
({ __proto__: v7 }).toLocaleString().includes(v7);
FuzzerInjectionPoint(11);