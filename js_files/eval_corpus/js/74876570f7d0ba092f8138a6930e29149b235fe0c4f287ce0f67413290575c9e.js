
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        const v6 = !f4;
FuzzerInjectionPoint(7);
        %VerifyType(f0);
FuzzerInjectionPoint(8);
        [v6];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4(f0);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);