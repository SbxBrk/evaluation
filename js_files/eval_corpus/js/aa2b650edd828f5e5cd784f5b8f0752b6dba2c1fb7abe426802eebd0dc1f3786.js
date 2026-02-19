
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float64Array.constructor = Symbol;
FuzzerInjectionPoint(2);
const t1 = Float64Array.constructor;
FuzzerInjectionPoint(3);
const v3 = t1();
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return this.console.trace();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4(v3);
FuzzerInjectionPoint(8);