
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -4294967295;
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        Date();
FuzzerInjectionPoint(5);
        v1++;
FuzzerInjectionPoint(6);
        v1.trunc();
FuzzerInjectionPoint(7);
    } catch(e6) {
FuzzerInjectionPoint(8);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
            return a9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f7(f7, e6, v1);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v1;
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