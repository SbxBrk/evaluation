
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[1] = 1.7976931348623157e+308;
FuzzerInjectionPoint(2);
const v6 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v6);
FuzzerInjectionPoint(4);
function f8() {
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = new Float32Array(Float32Array);
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    return 1.7976931348623157e+308;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(f10, Symbol.species, { enumerable: true, value: f8 });
FuzzerInjectionPoint(12);
Object.defineProperty(v9, "constructor", { enumerable: true, value: f10 });
FuzzerInjectionPoint(13);
v9.slice();
FuzzerInjectionPoint(14);