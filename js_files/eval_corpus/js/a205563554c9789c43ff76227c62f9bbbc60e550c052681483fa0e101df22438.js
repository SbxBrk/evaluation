
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(10, { maxByteLength: 64 });
FuzzerInjectionPoint(2);
const v7 = new Float32Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return 4.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7.toString = f8;
FuzzerInjectionPoint(7);
v7[1] = v7;
FuzzerInjectionPoint(8);
Uint8ClampedArray.from(v7);
FuzzerInjectionPoint(9);