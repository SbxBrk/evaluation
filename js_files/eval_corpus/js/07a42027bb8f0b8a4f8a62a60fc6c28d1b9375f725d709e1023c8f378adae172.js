
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float64Array.constructor = Symbol;
FuzzerInjectionPoint(2);
const v2 = Float64Array.constructor;
FuzzerInjectionPoint(3);
const v3 = v2(v2);
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    const v7 = this.console;
FuzzerInjectionPoint(6);
    v7.trace();
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(v3);
FuzzerInjectionPoint(10);