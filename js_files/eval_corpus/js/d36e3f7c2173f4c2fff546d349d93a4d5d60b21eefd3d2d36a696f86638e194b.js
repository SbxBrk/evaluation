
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
        const v15 = {

            n(a13, a14) {
FuzzerInjectionPoint(9);
                return v8;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return f5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f5(a3, f1);
FuzzerInjectionPoint(15);
    class C17 {

        constructor(a19, a20) {
FuzzerInjectionPoint(17);
            %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    return f1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1(f1, v0, f1);
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();