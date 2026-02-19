
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [536870912,4];
FuzzerInjectionPoint(2);
const v4 = Array();
FuzzerInjectionPoint(3);
v4[10] = 1024372153n;
FuzzerInjectionPoint(4);
v4[73] = v4;
FuzzerInjectionPoint(5);
const v5 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(6);
const v6 = { __proto__: v4, ...v5 };
FuzzerInjectionPoint(7);
v6[3] = v6;
FuzzerInjectionPoint(8);
v6[24] = 64n;
FuzzerInjectionPoint(9);
Object.defineProperty(v6, 65, { writable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(10);
v6.toLocaleString().includes(v4);
FuzzerInjectionPoint(11);