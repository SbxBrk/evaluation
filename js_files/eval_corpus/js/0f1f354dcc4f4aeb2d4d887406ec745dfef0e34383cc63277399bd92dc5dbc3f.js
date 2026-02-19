
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
const v1 = v0 >>> v0;
FuzzerInjectionPoint(3);
const v4 = Array(122);
FuzzerInjectionPoint(4);
v4.fill(v1);
FuzzerInjectionPoint(5);
const v6 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
({ __proto__: v4, ...v6 }).toLocaleString();
FuzzerInjectionPoint(7);