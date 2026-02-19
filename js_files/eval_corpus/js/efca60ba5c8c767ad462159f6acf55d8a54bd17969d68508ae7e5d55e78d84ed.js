
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(4);
            v8++;
FuzzerInjectionPoint(5);
            function f11(a12, a13, a14) {
FuzzerInjectionPoint(6);
                return a5;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            "p" + v8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4(a1, a1, a3);
FuzzerInjectionPoint(13);
    return a1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
const v18 = f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v18, f0, v17);
FuzzerInjectionPoint(19);