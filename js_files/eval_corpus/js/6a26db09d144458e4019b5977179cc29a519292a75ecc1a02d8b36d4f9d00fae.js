
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return ArrayBuffer;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(f8, Symbol.species, { enumerable: true, value: Uint8Array });
FuzzerInjectionPoint(7);
Object.defineProperty(v7, "constructor", { enumerable: true, value: f8 });
FuzzerInjectionPoint(8);
v7.slice();
FuzzerInjectionPoint(9);