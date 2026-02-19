
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [5,-9007199254740990,55450,-850133874,536870888,128,-431907015];
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(3);
const v5 = new Float64Array(1621);
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    return 1e-15;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v5[Symbol.toPrimitive] = f6;
FuzzerInjectionPoint(8);
v5.set(v2);
FuzzerInjectionPoint(9);
v5[1] = v5;
FuzzerInjectionPoint(10);
v5.sort();
FuzzerInjectionPoint(11);