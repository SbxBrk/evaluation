
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array(122);
FuzzerInjectionPoint(2);
v3[52] = 512;
FuzzerInjectionPoint(3);
const v4 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(4);
const v6 = ({ __proto__: v3, ...v4 }).toLocaleString();
FuzzerInjectionPoint(5);
const v7 = Array(122);
FuzzerInjectionPoint(6);
v7[39] = v6;
FuzzerInjectionPoint(7);
v7[73] = v7;
FuzzerInjectionPoint(8);
const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(9);
({ __proto__: v7, ...v8 }).toLocaleString().includes(v7);
FuzzerInjectionPoint(10);