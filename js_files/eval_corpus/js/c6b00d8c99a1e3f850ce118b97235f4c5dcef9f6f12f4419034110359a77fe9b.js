
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5,-9007199254740990,55450,-850133874,536870888,128,-431907015];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
v1[6] = v1;
FuzzerInjectionPoint(4);
v1.push(v1);
FuzzerInjectionPoint(5);
const v5 = new Float64Array(1621);
FuzzerInjectionPoint(6);
v5.set(v1);
FuzzerInjectionPoint(7);
v5.sort();
FuzzerInjectionPoint(8);