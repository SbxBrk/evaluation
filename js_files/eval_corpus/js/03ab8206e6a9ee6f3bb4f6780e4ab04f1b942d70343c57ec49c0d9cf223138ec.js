
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    `Tjn${-2053101372}setMonth`;
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    f0();
FuzzerInjectionPoint(7);
    f0();
FuzzerInjectionPoint(8);
    f0(f0, a7, a7);
FuzzerInjectionPoint(9);
    return a9;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f6(f6, f6, f0);
FuzzerInjectionPoint(12);
const v14 = f6();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(14);
f6(v13, v14, f6);
FuzzerInjectionPoint(15);