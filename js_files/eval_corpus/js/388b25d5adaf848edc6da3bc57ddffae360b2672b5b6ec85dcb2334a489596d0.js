
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Int8Array | Int8Array;
FuzzerInjectionPoint(2);
const v2 = [536870912,4];
FuzzerInjectionPoint(3);
const v4 = Array(v1);
FuzzerInjectionPoint(4);
v4[73] = v4;
FuzzerInjectionPoint(5);
const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
const v6 = { __proto__: v4, ...v5 };
FuzzerInjectionPoint(7);
v6[67] = v1;
FuzzerInjectionPoint(8);
Object.defineProperty(v6, 65, { writable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(9);
v6.toLocaleString().includes(v4);
FuzzerInjectionPoint(10);