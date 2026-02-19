
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -9007199254740992;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
            v0 -= "p" + v9;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return a3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    return a3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1(f1(), v0, f1);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);