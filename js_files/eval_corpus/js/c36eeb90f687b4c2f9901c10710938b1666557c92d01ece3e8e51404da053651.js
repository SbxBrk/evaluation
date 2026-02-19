
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(10, v3);
FuzzerInjectionPoint(3);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(4);
function f8(a9, a10) {
FuzzerInjectionPoint(5);
    return -9223372036854775807;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v7.toString = f8;
FuzzerInjectionPoint(8);
v7[1] = v7;
FuzzerInjectionPoint(9);
const v13 = new ArrayBuffer(129, v3);
FuzzerInjectionPoint(10);
const v14 = new Int8Array(v13);
FuzzerInjectionPoint(11);
v14.set(v7);
FuzzerInjectionPoint(12);