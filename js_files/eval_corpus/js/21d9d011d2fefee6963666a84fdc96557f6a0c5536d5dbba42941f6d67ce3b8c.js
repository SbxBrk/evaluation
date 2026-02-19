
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
            C2 ^ (v5 == v5);
FuzzerInjectionPoint(8);
            `1v${v3}mwetT`;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f1;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
    return f1();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();