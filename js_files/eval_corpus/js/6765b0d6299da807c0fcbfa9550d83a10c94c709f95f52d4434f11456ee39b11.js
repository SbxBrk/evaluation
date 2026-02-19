
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = Math.abs(f0);
FuzzerInjectionPoint(3);
    function f3(a4, a5) {
FuzzerInjectionPoint(4);
        return a5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C6 {

        constructor(a8, a9) {
FuzzerInjectionPoint(8);
            %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    return v2;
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