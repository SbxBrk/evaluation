
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9007199254740990];
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(4058, { maxByteLength: 4058 });
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(v7);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = new Float32Array(v1);
FuzzerInjectionPoint(8);
function f12() {
FuzzerInjectionPoint(9);
    return ArrayBuffer;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f12, Symbol.species, { enumerable: true, value: f9 });
FuzzerInjectionPoint(12);
Object.defineProperty(v11, "constructor", { enumerable: true, value: f12 });
FuzzerInjectionPoint(13);
v11.slice();
FuzzerInjectionPoint(14);