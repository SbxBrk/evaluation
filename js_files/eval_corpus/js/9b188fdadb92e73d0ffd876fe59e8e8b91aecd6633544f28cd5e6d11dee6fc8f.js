
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [5,-9007199254740990,55450,-850133874,536870888,128,-431907015];
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
v2.unshift(9);
FuzzerInjectionPoint(4);
v2[0] = v2;
FuzzerInjectionPoint(5);
const v6 = new Float64Array(1621);
FuzzerInjectionPoint(6);
v6.set(v2);
FuzzerInjectionPoint(7);
v6[1] = v2;
FuzzerInjectionPoint(8);
v6.sort();
FuzzerInjectionPoint(9);