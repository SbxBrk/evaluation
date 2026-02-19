
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("c").blink();
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
v2[Symbol.toStringTag] = v1;
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f5.constructor;
FuzzerInjectionPoint(8);
try { v7(v2, v7); } catch (e) {}
FuzzerInjectionPoint(9);