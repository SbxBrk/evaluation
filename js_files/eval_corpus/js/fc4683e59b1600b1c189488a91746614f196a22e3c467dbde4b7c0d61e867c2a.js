
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = ({ a: -4294967295 }).a;
FuzzerInjectionPoint(3);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        return a5 > a5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4(f4, f4());
FuzzerInjectionPoint(7);
    return v3 >> v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);