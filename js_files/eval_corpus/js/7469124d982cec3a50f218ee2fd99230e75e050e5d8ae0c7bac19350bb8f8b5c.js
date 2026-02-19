
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = { maxByteLength: 4058 };
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(4058, v5);
FuzzerInjectionPoint(3);
const v8 = new Int16Array(v7);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new Uint32Array(256);
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f11, Symbol.species, { enumerable: true, value: f9 });
FuzzerInjectionPoint(12);
Object.defineProperty(v10, "constructor", { enumerable: true, value: f11 });
FuzzerInjectionPoint(13);
v10.slice();
FuzzerInjectionPoint(14);