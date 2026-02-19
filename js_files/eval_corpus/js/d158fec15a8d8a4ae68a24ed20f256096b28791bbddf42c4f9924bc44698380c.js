
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        let v5 = 0;
FuzzerInjectionPoint(4);
        do {
FuzzerInjectionPoint(5);
            a4 = v5;
FuzzerInjectionPoint(6);
            v5++;
FuzzerInjectionPoint(7);
        } while (v5 < 7)
FuzzerInjectionPoint(8);
        return v5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f1.call(f1);
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);