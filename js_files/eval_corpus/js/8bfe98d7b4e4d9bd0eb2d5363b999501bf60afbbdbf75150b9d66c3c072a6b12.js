
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1446 };
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return 461;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2.valueOf = f3;
FuzzerInjectionPoint(6);
const v5 = new SharedArrayBuffer(v2, v2);
FuzzerInjectionPoint(7);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(8);
Object.values(v7);
FuzzerInjectionPoint(9);