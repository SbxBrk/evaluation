
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    return a5.length;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = f2.bind().bind();
FuzzerInjectionPoint(5);
v8(BigInt64Array, Uint16Array, v8);
FuzzerInjectionPoint(6);