
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 2147483649;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(5);
const v10 = new Int32Array(v8);
FuzzerInjectionPoint(6);
v10.toString = f1;
FuzzerInjectionPoint(7);
v10[58] = v10;
FuzzerInjectionPoint(8);