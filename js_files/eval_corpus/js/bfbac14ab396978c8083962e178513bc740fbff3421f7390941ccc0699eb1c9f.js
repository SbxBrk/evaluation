
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -9223372036854775807;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new SharedArrayBuffer(257, { maxByteLength: 1719153906 });
FuzzerInjectionPoint(5);
const v8 = new Float32Array(v6);
FuzzerInjectionPoint(6);
v8.valueOf = f1;
FuzzerInjectionPoint(7);
v8[11] = v8;
FuzzerInjectionPoint(8);
new Int32Array(v8);
FuzzerInjectionPoint(9);