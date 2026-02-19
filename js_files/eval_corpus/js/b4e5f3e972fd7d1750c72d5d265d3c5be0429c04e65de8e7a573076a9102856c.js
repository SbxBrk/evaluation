
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        const v3 = Array();
FuzzerInjectionPoint(4);
        const v4 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(5);
        function f5(a6, a7) {
FuzzerInjectionPoint(6);
            a6[1] = v1;
FuzzerInjectionPoint(7);
            a6[1] = a6;
FuzzerInjectionPoint(8);
            return v3;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f5(v3);
FuzzerInjectionPoint(11);
        return f5(v4);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);