
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [5,-9007199254740990,55450,-850133874,536870888,128,-431907015];
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
const v4 = new Int32Array(1621);
FuzzerInjectionPoint(4);
v4.set(v2);
FuzzerInjectionPoint(5);
v4.sort();
FuzzerInjectionPoint(6);