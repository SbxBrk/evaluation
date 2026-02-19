
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5.0;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        const v9 = ~-1922237579;
FuzzerInjectionPoint(5);
        const v10 = v9 + v9;
FuzzerInjectionPoint(6);
        v0 = v10;
FuzzerInjectionPoint(7);
        return v10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    class C12 {

        constructor(a14, a15) {
FuzzerInjectionPoint(12);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(f1, f1, v0);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1(v0, f1, f1);