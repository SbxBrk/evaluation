
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return await -57788;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(-57788, f1(-57788, f1));
FuzzerInjectionPoint(5);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(6);