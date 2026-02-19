
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(2437);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = new Float32Array(v7);
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(11);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f11 });
FuzzerInjectionPoint(12);
v10.slice();
FuzzerInjectionPoint(13);