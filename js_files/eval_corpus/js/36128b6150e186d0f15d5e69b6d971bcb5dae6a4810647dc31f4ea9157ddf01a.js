
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float64Array.constructor = f0;
FuzzerInjectionPoint(5);
const v4 = Float64Array.constructor;
FuzzerInjectionPoint(6);
const v5 = v4(v4, v4, Float64Array, v4, v4);
FuzzerInjectionPoint(7);
function f6(a7) {
FuzzerInjectionPoint(8);
    const v9 = this.console;
FuzzerInjectionPoint(9);
    v9.trace(f6, v5, v9);
FuzzerInjectionPoint(10);
    return Float64Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6(v5);
FuzzerInjectionPoint(13);