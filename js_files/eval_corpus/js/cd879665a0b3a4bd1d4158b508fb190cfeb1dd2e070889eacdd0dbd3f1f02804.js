
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
const v2 = Array();
FuzzerInjectionPoint(3);
v2[73] = v2;
FuzzerInjectionPoint(4);
const v3 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(5);
v3[3] = v3;
FuzzerInjectionPoint(6);
const v4 = { __proto__: v2, ...v3 };
FuzzerInjectionPoint(7);
Object.defineProperty(v4, 65, { writable: true, enumerable: true, value: v0 });
FuzzerInjectionPoint(8);
v4.toLocaleString(Array, v3).includes(v2);
FuzzerInjectionPoint(9);