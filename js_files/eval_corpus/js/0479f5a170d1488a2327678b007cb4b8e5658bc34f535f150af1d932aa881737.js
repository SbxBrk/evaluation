
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 2147483647;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = new SharedArrayBuffer(257, { maxByteLength: 1719153906 });
FuzzerInjectionPoint(5);
const v9 = new Float32Array(v7);
FuzzerInjectionPoint(6);
v9.valueOf = f2;
FuzzerInjectionPoint(7);
v9[11] = v9;
FuzzerInjectionPoint(8);
new Uint8ClampedArray(v9);
FuzzerInjectionPoint(9);