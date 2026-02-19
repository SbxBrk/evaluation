
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(3);
    v7.preventExtensions(a5);
FuzzerInjectionPoint(4);
    v7.freeze(a5);
FuzzerInjectionPoint(5);
    return f2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(f2, "undefined", this);
FuzzerInjectionPoint(8);