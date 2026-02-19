
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f0 | {};
FuzzerInjectionPoint(5);
const v7 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(6);
const v9 = new Int32Array(v7);
FuzzerInjectionPoint(7);
v9.lastIndexOf(v2);
FuzzerInjectionPoint(8);