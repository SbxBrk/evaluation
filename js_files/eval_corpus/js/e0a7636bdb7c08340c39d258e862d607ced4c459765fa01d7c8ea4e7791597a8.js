
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
            v2[v3];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f1();
FuzzerInjectionPoint(9);
    %OptimizeMaglevOnNextCall(f1);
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