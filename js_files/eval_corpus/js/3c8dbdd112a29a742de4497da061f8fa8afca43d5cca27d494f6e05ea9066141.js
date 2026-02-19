
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5.0;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        let v8 = 4294967295;
FuzzerInjectionPoint(5);
        new Uint8ClampedArray(a6, a2);
FuzzerInjectionPoint(6);
        v0 = v8++;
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
    return f5(f1, f1);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v17 = f1();
FuzzerInjectionPoint(17);
const v18 = f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1(v17, v18, v17);