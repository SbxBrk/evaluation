
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(64);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(3);
const v9 = new Int32Array(v7);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return 257;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11(a12, a13) {
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f10[Symbol.species] = f11;
FuzzerInjectionPoint(11);
Object.defineProperty(v9, "constructor", { value: f10 });
FuzzerInjectionPoint(12);
v9.slice();
FuzzerInjectionPoint(13);