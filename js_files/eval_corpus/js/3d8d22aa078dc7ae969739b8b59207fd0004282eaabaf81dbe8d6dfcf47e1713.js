
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array(Array);
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return { __proto__: v1 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f2 >= f2;
FuzzerInjectionPoint(6);
const v7 = f2(f2, f2);
FuzzerInjectionPoint(7);
try { v7.findLast(v6); } catch (e) {}
FuzzerInjectionPoint(8);