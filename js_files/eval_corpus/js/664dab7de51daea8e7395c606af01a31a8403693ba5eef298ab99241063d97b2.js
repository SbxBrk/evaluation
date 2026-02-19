
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return undefined;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return f1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f2 });
FuzzerInjectionPoint(8);
/zg/mdv[Symbol.replace].call(Uint8Array, undefined, f2);
FuzzerInjectionPoint(9);