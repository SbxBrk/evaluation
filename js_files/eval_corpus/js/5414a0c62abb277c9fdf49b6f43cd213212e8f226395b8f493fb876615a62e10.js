
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Proxy(Uint8Array, {});
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    this.console.trace();
FuzzerInjectionPoint(4);
    return a7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f5(59, v4);
FuzzerInjectionPoint(7);