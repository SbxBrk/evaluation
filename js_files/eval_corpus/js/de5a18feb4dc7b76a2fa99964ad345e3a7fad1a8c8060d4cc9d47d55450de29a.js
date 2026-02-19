
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return f7;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f8(a9, a10) {
FuzzerInjectionPoint(7);
    return v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7[Symbol.species] = f8;
FuzzerInjectionPoint(10);
Object.defineProperty(v6, "constructor", { value: f7 });
FuzzerInjectionPoint(11);
v6.slice();
FuzzerInjectionPoint(12);