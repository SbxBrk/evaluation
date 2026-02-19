
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(4096);
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    arguments[2845] = Date;
FuzzerInjectionPoint(4);
    const v7 = arguments.constructor;
FuzzerInjectionPoint(5);
    v7.assign(arguments, v3);
FuzzerInjectionPoint(6);
    v7.values(arguments);
FuzzerInjectionPoint(7);
    return Float32Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(Float32Array);
FuzzerInjectionPoint(10);