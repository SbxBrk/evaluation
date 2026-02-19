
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
        new Uint8ClampedArray();
FuzzerInjectionPoint(6);
        const v11 = v8++;
FuzzerInjectionPoint(7);
        v0 = v11 + (v11 - v11);
FuzzerInjectionPoint(8);
        const v17 = {

            n(a15, a16) {
FuzzerInjectionPoint(10);
                return v8;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        return f5;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f5();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = f1(v0, v0, v0);
FuzzerInjectionPoint(18);
f1(v19, v19, v19);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();