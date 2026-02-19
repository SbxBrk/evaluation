
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint8Array.bind(Uint8Array, Uint8Array, Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v7 = this.console;
FuzzerInjectionPoint(4);
    v7.trace(a4, this, a4, v7, v7);
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(v1);
FuzzerInjectionPoint(8);