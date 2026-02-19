
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(57, { maxByteLength: 257 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
function f8(a9, a10) {
FuzzerInjectionPoint(4);
    return -(-767);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7.valueOf = f8;
FuzzerInjectionPoint(7);
v7[2] = v7;
FuzzerInjectionPoint(8);
new Uint8ClampedArray(v7);
FuzzerInjectionPoint(9);