
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v8 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    return v8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = new Float32Array(v7);
FuzzerInjectionPoint(7);
v10.fill(256);
FuzzerInjectionPoint(8);
function f12() {
FuzzerInjectionPoint(9);
    return 268435441;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f12, Symbol.species, { enumerable: true, value: f9 });
FuzzerInjectionPoint(12);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f12 });
FuzzerInjectionPoint(13);
v10.slice();
FuzzerInjectionPoint(14);