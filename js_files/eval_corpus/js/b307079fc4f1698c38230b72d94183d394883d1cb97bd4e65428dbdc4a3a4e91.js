
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,996.9259374269357];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = undefined % undefined;
FuzzerInjectionPoint(4);
    const v4 = v3 - v3;
FuzzerInjectionPoint(5);
    for (const v5 of v0) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v3 <= v4 ? v3 : v4;
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);