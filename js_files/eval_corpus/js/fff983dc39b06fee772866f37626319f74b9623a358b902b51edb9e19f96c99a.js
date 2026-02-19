
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 16;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Float32Array(v0);
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Uint8Array, "exec", { writable: true, value: f4 });
FuzzerInjectionPoint(8);
/zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(9);