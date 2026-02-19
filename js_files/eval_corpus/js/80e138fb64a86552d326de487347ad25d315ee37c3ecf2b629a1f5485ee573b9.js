
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(4096);
FuzzerInjectionPoint(2);
function F4(a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(F4, "raw", { value: v2 });
FuzzerInjectionPoint(6);
("-2147483649").constructor.raw(F4);
FuzzerInjectionPoint(7);