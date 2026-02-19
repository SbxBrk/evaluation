
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(10);
FuzzerInjectionPoint(2);
const v7 = new ArrayBuffer(257, { maxByteLength: 795 });
FuzzerInjectionPoint(3);
const v8 = new Uint8Array(v7);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return f9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10(a11, a12) {
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f9[Symbol.species] = f10;
FuzzerInjectionPoint(11);
Object.defineProperty(v2, "constructor", { value: f9 });
FuzzerInjectionPoint(12);
v2.slice();
FuzzerInjectionPoint(13);