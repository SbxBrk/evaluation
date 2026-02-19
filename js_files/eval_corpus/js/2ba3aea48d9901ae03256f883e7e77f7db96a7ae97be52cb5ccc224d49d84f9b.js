
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = Float64Array.constructor;
FuzzerInjectionPoint(2);
const v2 = t0();
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    return this.console.trace();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3(v2);
FuzzerInjectionPoint(7);