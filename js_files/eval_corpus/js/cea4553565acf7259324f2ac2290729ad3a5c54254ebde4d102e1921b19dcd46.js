
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v5);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return v6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = new Float32Array(Float32Array);
FuzzerInjectionPoint(7);
function f10() {
FuzzerInjectionPoint(8);
    return Float32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f10, Symbol.species, { enumerable: true, value: f7 });
FuzzerInjectionPoint(11);
Object.defineProperty(v9, "constructor", { enumerable: true, value: f10 });
FuzzerInjectionPoint(12);
v9.slice();
FuzzerInjectionPoint(13);