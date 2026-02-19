
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(4096);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    arguments[4025] = a4;
FuzzerInjectionPoint(4);
    const v6 = arguments.constructor;
FuzzerInjectionPoint(5);
    v6.assign(arguments, v2);
FuzzerInjectionPoint(6);
    return v6.values(arguments);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(Float32Array);
FuzzerInjectionPoint(9);