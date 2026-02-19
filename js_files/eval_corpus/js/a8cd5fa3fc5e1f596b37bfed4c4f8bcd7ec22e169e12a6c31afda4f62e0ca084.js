
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v7 = new Int32Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return f8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f8[Symbol.species] = Float32Array;
FuzzerInjectionPoint(7);
Object.defineProperty(v7, "constructor", { value: f8 });
FuzzerInjectionPoint(8);
v7.slice();
FuzzerInjectionPoint(9);