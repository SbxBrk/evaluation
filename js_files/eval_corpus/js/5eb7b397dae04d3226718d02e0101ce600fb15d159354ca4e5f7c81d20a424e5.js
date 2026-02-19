
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int32Array(10);
FuzzerInjectionPoint(2);
const v8 = new ArrayBuffer(257, { maxByteLength: 795 });
FuzzerInjectionPoint(3);
const v9 = new Uint32Array(v8);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    return v8;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f11(a12, a13) {
FuzzerInjectionPoint(8);
    return v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f10[Symbol.species] = f11;
FuzzerInjectionPoint(11);
Object.defineProperty(v3, "constructor", { value: f10 });
FuzzerInjectionPoint(12);
v3.slice();
FuzzerInjectionPoint(13);