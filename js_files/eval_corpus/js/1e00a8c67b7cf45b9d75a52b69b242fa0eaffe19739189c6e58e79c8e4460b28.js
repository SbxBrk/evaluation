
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
        try { C2(); } catch (e) {}
FuzzerInjectionPoint(6);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
            v4++;
FuzzerInjectionPoint(8);
            ("p" + v4)[1][0];
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f0;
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