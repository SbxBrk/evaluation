
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(16, { maxByteLength: 512 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
function f8(a9) {
FuzzerInjectionPoint(4);
    return -9007199254740990;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7.toString = f8;
FuzzerInjectionPoint(7);
v7[0] = v7;
FuzzerInjectionPoint(8);
new Uint8Array(v7);
FuzzerInjectionPoint(9);