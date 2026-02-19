
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(64, { maxByteLength: 3947 });
FuzzerInjectionPoint(2);
const v6 = new Float64Array(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    return -9223372036854775808;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.toString = f7;
FuzzerInjectionPoint(7);
v6[6] = v6;
FuzzerInjectionPoint(8);
new Uint32Array(v6);
FuzzerInjectionPoint(9);