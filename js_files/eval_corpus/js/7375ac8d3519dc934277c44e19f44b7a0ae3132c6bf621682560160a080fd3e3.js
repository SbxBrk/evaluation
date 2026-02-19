
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(16);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f3 });
FuzzerInjectionPoint(6);
/zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(7);