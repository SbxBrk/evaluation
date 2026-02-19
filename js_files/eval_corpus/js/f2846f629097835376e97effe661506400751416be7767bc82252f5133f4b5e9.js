
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 7.80450495336768;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = { maxByteLength: 1446 };
FuzzerInjectionPoint(5);
v6.toString = f1;
FuzzerInjectionPoint(6);
const v7 = new SharedArrayBuffer(v6, v6);
FuzzerInjectionPoint(7);
const v9 = new Float32Array(v7);
FuzzerInjectionPoint(8);
Object.values(v9);
FuzzerInjectionPoint(9);