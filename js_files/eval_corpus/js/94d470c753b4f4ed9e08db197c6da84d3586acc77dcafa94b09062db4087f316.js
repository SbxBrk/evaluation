
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int32Array, {});
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(6);