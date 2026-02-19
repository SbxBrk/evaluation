
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(62);
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return Int8Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f5.call();
FuzzerInjectionPoint(6);
const v10 = new ArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(7);
const v11 = new v6(v10);
FuzzerInjectionPoint(8);
v11.set(v2);
FuzzerInjectionPoint(9);