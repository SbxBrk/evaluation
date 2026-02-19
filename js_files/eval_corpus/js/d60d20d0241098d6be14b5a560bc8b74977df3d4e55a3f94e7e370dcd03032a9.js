
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(257, { maxByteLength: 65537 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
function f8() {
FuzzerInjectionPoint(4);
    return 2147483649;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v7.toString = f8;
FuzzerInjectionPoint(7);
v7[8] = v7;
FuzzerInjectionPoint(8);
const v10 = new Uint16Array(v5);
FuzzerInjectionPoint(9);
v10.set(v7);
FuzzerInjectionPoint(10);