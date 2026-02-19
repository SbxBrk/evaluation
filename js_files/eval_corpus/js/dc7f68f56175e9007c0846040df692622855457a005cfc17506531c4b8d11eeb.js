
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2) {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f1 });
FuzzerInjectionPoint(8);
/zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(9);