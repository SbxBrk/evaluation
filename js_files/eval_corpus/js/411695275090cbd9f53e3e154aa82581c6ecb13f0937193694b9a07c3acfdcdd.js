
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5.0;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        let v8 = -1922237579;
FuzzerInjectionPoint(5);
        const v9 = v8++;
FuzzerInjectionPoint(6);
        v0 = v9 + (v9 - v9);
FuzzerInjectionPoint(7);
        return a7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    class C13 {

        constructor(a15, a16) {
FuzzerInjectionPoint(12);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    return v0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = f1(v0, v0, v0);
FuzzerInjectionPoint(18);
const v18 = f1(v17, v17, f1);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1(v18, v18, f1);