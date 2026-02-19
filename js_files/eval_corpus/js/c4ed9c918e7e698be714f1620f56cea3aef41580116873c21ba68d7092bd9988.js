
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.escape(v1);
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    return f3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f3.constructor;
FuzzerInjectionPoint(7);
try { v5(v2); } catch (e) {}
FuzzerInjectionPoint(8);