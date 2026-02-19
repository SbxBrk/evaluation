
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float32Array(Float32Array, Float32Array, Float32Array);
FuzzerInjectionPoint(2);
const v3 = Symbol.toPrimitive;
FuzzerInjectionPoint(3);
const v4 = {};
FuzzerInjectionPoint(4);
try {
FuzzerInjectionPoint(5);
    Reflect.apply(v1.lastIndexOf, v3, v4);
FuzzerInjectionPoint(6);
} catch(e8) {
FuzzerInjectionPoint(7);
    e8.stack;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);