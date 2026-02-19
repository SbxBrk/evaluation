
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1895, { maxByteLength: 1895 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    return arguments.constructor;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f7(v4).values(v6);
FuzzerInjectionPoint(7);