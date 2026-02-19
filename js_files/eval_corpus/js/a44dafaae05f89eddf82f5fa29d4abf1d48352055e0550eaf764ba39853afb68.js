
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        let v7 = a6 / a6;
FuzzerInjectionPoint(4);
        v7--;
FuzzerInjectionPoint(5);
        let v9 = a4 % v7;
FuzzerInjectionPoint(6);
        class C10 {

        }
FuzzerInjectionPoint(8);
        return v9--;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5(5);
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const t12 = f1();
FuzzerInjectionPoint(14);
const v14 = t12();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v14, v14, f1);