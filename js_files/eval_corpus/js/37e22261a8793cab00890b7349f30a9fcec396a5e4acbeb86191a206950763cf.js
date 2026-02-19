
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    const v5 = v4.constructor;
FuzzerInjectionPoint(5);
    v5.freeze(v0);
FuzzerInjectionPoint(6);
    v5.preventExtensions(a3);
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1(v0, v0);
FuzzerInjectionPoint(10);
f1(v0, v0);
FuzzerInjectionPoint(11);