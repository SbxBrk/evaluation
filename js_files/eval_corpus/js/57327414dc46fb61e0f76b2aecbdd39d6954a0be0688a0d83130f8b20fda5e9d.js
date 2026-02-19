
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 6;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Int16Array(v0);
FuzzerInjectionPoint(4);
const v6 = Array(122);
FuzzerInjectionPoint(5);
const v7 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
const v9 = ({ __proto__: v6, ...v7 }).toLocaleString(122);
FuzzerInjectionPoint(7);
v9.anchor(v9).includes(v3);
FuzzerInjectionPoint(8);