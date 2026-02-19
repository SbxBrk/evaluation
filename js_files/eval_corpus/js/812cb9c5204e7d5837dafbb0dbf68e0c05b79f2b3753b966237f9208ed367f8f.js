
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -1.0;
FuzzerInjectionPoint(2);
const v2 = v1++;
FuzzerInjectionPoint(3);
const v5 = Array(122);
FuzzerInjectionPoint(4);
const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
const v8 = ({ __proto__: v5, ...v6 }).toLocaleString(Array, v2);
FuzzerInjectionPoint(6);
Array[v8] ||= 0.07583044256989935;
FuzzerInjectionPoint(7);
v8.split(v1);
FuzzerInjectionPoint(8);