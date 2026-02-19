
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = new SharedArrayBuffer(1251, { maxByteLength: 1251 });
FuzzerInjectionPoint(3);
    const v8 = new Uint8ClampedArray(v6);
FuzzerInjectionPoint(4);
    return v8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = new Float32Array(1024);
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    return v10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f1 });
FuzzerInjectionPoint(11);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f11 });
FuzzerInjectionPoint(12);
v10.slice();
FuzzerInjectionPoint(13);