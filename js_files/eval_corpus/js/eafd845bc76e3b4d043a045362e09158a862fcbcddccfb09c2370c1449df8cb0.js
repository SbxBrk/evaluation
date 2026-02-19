
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [10,0,13,12897,-4096];
FuzzerInjectionPoint(2);
v3[129] = 536870887;
FuzzerInjectionPoint(3);
const v4 = { __proto__: v3 };
FuzzerInjectionPoint(4);
v4.push(Uint8Array);
FuzzerInjectionPoint(5);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(6);
v6.reverse();
FuzzerInjectionPoint(7);
v6.toSorted();
FuzzerInjectionPoint(8);