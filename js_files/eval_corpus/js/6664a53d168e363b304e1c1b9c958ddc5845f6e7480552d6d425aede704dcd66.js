
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 268435441 };
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(1024, v4);
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = new Uint16Array(Float32Array);
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f10, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(12);
Object.defineProperty(v9, "constructor", { enumerable: true, value: f10 });
FuzzerInjectionPoint(13);
v9.slice();
FuzzerInjectionPoint(14);