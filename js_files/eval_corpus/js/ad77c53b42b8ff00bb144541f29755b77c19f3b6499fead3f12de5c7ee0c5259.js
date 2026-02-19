
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        a3 ^ (a3 !== a3);
FuzzerInjectionPoint(4);
        return -4294967295;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v6 = f2(f2);
FuzzerInjectionPoint(7);
    f2(-4294967295);
FuzzerInjectionPoint(8);
    return v6;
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