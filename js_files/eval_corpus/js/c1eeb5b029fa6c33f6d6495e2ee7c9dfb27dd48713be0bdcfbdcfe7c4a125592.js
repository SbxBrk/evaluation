
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        const v6 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(4);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
            if (this < (v7 - v7)) {
FuzzerInjectionPoint(6);
                v6[8];
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return v6;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f5();
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v12 = f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1(v12, v12, this));
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);