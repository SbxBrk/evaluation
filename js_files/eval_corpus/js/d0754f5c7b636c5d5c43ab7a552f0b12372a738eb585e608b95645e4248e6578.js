
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1895 };
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new SharedArrayBuffer(f3, v2);
FuzzerInjectionPoint(6);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(7);
function f7(a8) {
FuzzerInjectionPoint(8);
    return arguments.constructor;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7().values(v6);
FuzzerInjectionPoint(11);