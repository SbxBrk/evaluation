
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5,-9007199254740990,55450,-850133874,536870888,128,-431907015];
FuzzerInjectionPoint(2);
v0[80] = v0;
FuzzerInjectionPoint(3);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(4);
const v4 = new Float64Array(1621);
FuzzerInjectionPoint(5);
v4[1386] = v4;
FuzzerInjectionPoint(6);
v4.sort(v4.set(v1));
FuzzerInjectionPoint(7);