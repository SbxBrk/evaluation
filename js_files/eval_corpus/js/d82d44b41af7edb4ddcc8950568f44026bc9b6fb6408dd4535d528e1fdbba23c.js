
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Int8Array;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f1.call(Int8Array, Int8Array, f1);
FuzzerInjectionPoint(5);
const v5 = new Uint32Array(13);
FuzzerInjectionPoint(6);
const v10 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(7);
const v11 = new v2(v10);
FuzzerInjectionPoint(8);
v11.set(v5);
FuzzerInjectionPoint(9);