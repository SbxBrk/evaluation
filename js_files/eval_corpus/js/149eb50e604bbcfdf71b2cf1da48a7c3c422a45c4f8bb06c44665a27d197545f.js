
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        `Tjn${-2053101372}setMonth`;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f4(f0, a3, a1);
FuzzerInjectionPoint(6);
    f4(f0, a1, f4);
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    return a1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0(), f0);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);