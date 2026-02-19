
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4() {
FuzzerInjectionPoint(6);
        Math.cos(f0);
FuzzerInjectionPoint(7);
        return f3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    return f4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);