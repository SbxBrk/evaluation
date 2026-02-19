
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        class C2 {

        }
FuzzerInjectionPoint(5);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
            function F4(a6, a7, a8) {
FuzzerInjectionPoint(7);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            +C2;
FuzzerInjectionPoint(10);
            ++C2;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return f0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
    f1();
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();