
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        let v4 = a3 / a3;
FuzzerInjectionPoint(4);
        let v5 = v4++;
FuzzerInjectionPoint(5);
        v5++;
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f2(-163530867);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);