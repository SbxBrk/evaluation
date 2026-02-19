
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    return 65536;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.toString = f7;
FuzzerInjectionPoint(7);
v6[10] = v6;
FuzzerInjectionPoint(8);