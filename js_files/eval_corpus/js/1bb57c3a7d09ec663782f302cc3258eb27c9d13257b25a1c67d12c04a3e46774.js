
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3.0;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v4 = Array(122);
FuzzerInjectionPoint(4);
const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
parseInt(({ __proto__: v4, ...v5 }).toLocaleString(), v0);
FuzzerInjectionPoint(6);