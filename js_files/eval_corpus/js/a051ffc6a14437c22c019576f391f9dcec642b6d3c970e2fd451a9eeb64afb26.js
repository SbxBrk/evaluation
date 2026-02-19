
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    ({}).constructor.freeze(a3);
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = constructor();
FuzzerInjectionPoint(6);
f0(v8, f0, v8);
FuzzerInjectionPoint(7);
const v11 = d8.test;
FuzzerInjectionPoint(8);
v11.installConditionalFeatures(v11, v8, v11, v11);
FuzzerInjectionPoint(9);