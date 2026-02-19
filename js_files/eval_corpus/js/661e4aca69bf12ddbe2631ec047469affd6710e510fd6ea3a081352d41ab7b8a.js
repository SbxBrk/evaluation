
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return v7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f9() {
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f9, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(10);
const v14 = new Int32Array(2897);
FuzzerInjectionPoint(11);
v14.constructor = f9;
FuzzerInjectionPoint(12);
v14.slice(Int32Array, 2.0);
FuzzerInjectionPoint(13);