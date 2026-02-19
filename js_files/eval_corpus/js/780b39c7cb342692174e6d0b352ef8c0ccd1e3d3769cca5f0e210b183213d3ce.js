
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(64, { maxByteLength: 64 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
function f8(a9) {
FuzzerInjectionPoint(4);
    return 2147483648;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v7, "toString", { writable: true, value: f8 });
FuzzerInjectionPoint(7);
v7[11] = v7;
FuzzerInjectionPoint(8);
Reflect.construct(Uint8Array, [v7]);
FuzzerInjectionPoint(9);