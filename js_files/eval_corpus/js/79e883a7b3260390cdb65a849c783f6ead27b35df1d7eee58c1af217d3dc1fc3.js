
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f2 });
FuzzerInjectionPoint(6);
/zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(7);