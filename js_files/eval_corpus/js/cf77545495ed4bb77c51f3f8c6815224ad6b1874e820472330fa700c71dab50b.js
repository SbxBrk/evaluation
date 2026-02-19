
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2) {
FuzzerInjectionPoint(2);
    return "M63C";
FuzzerInjectionPoint(3);
    return await a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1);
FuzzerInjectionPoint(6);
f1(f1);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);