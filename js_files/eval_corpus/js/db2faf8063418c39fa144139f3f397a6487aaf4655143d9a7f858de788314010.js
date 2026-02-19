
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        return a5;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = f1();
FuzzerInjectionPoint(6);
    Math.exp(v6);
FuzzerInjectionPoint(7);
    v6 || f1;
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);