
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = 128;
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
            v2 <<= v7;
FuzzerInjectionPoint(6);
            v7++;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
        return f3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);