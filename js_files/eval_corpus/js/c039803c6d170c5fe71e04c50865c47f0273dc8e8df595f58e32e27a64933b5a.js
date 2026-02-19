
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Float32Array, 2, { configurable: true, enumerable: true, value: 0.01037435065788972 });
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v8 = new Uint8ClampedArray(v7);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new Float32Array(Float32Array);
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    return v10;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f9 });
FuzzerInjectionPoint(12);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f11 });
FuzzerInjectionPoint(13);
v10.slice();
FuzzerInjectionPoint(14);