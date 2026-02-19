
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(237, { maxByteLength: 2384 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return Int8Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const t5 = f8.call();
FuzzerInjectionPoint(7);
const v10 = new t5(v4);
FuzzerInjectionPoint(8);
v10.set(v6);
FuzzerInjectionPoint(9);