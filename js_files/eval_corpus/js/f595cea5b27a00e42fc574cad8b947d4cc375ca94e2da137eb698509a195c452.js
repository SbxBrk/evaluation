
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 12 };
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return 887817.6743419173 >= 887817.6743419173;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = new ArrayBuffer(12, v2);
FuzzerInjectionPoint(6);
const v9 = new BigUint64Array(v7);
FuzzerInjectionPoint(7);
v9.toString = f3;
FuzzerInjectionPoint(8);
v9.fill(v9);
FuzzerInjectionPoint(9);