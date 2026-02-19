
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try { a1.apply(); } catch (e) {}
FuzzerInjectionPoint(3);
    const v7 = 128 >>> "-767161113";
FuzzerInjectionPoint(4);
    function f8() {
FuzzerInjectionPoint(5);
        return "-767161113";
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    [v7];
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);