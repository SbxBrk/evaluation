
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v10 = new SharedArrayBuffer(1251, { maxByteLength: 1251 });
FuzzerInjectionPoint(4);
    const v12 = new Uint8ClampedArray(v10);
FuzzerInjectionPoint(5);
    return v12;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v14 = new Float32Array(v4);
FuzzerInjectionPoint(8);
function f15() {
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f15, Symbol.species, { enumerable: true, value: f5 });
FuzzerInjectionPoint(12);
Object.defineProperty(v14, "constructor", { enumerable: true, value: f15 });
FuzzerInjectionPoint(13);
v14.slice();
FuzzerInjectionPoint(14);