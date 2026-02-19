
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
            const v5 = "p" + v3;
FuzzerInjectionPoint(7);
            C2 ^ (v5 >= v5);
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f0;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
    return f1();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();