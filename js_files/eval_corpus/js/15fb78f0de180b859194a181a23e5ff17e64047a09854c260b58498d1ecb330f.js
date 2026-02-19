
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v8 = new Uint32Array(v7);
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    return v8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = new Float64Array(Float32Array);
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return Float32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f9 });
FuzzerInjectionPoint(11);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f11 });
FuzzerInjectionPoint(12);
v10.slice();
FuzzerInjectionPoint(13);