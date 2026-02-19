
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    Reflect.apply(v2.lastIndexOf, null, v3);
FuzzerInjectionPoint(5);
} catch(e7) {
FuzzerInjectionPoint(6);
    e7.stack;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);