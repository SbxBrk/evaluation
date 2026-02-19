
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = { maxByteLength: 1446 };
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    return 16;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v4.valueOf = f5;
FuzzerInjectionPoint(6);
const v6 = new SharedArrayBuffer(v4, v4);
FuzzerInjectionPoint(7);
const v7 = new BigInt64Array(v6);
FuzzerInjectionPoint(8);
Object.values(v7);
FuzzerInjectionPoint(9);