
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [5,-9007199254740990,55450,-850133874,536870888,128,-431907015];
FuzzerInjectionPoint(2);
v1.unshift(-1448989582);
FuzzerInjectionPoint(3);
const v3 = { __proto__: v1 };
FuzzerInjectionPoint(4);
const v6 = new Float64Array(1621);
FuzzerInjectionPoint(5);
v6.set(v3);
FuzzerInjectionPoint(6);
v6.sort();
FuzzerInjectionPoint(7);