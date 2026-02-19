
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5.0;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        let v8 = 2147483649;
FuzzerInjectionPoint(5);
        v0 = v8 + v8++;
FuzzerInjectionPoint(6);
        return f5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5(f5, a3);
FuzzerInjectionPoint(9);
    class C12 {

        constructor(a14, a15) {
FuzzerInjectionPoint(11);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    return a4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();