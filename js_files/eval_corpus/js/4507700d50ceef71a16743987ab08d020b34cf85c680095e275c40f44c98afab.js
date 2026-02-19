
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2459, { maxByteLength: 2459 });
FuzzerInjectionPoint(2);
const v6 = new Uint8Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    return a8.lastIndexOf(2459);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v6.constructor = f7;
FuzzerInjectionPoint(7);
const t6 = v6.constructor;
FuzzerInjectionPoint(8);
t6(v6);
FuzzerInjectionPoint(9);