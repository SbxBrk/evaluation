
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(2);
const v7 = new Int8Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return -0.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(7);
v7[8] = v7;
FuzzerInjectionPoint(8);