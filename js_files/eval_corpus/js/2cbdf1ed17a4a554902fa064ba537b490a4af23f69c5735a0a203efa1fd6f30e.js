
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        a4++;
FuzzerInjectionPoint(4);
        return ({ c: a4, [a4]: -532021553 })[4];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3(3);
FuzzerInjectionPoint(7);
    %OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(8);
    f3();
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);