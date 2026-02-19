
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        if (v5 < (v5 - v5)) {
FuzzerInjectionPoint(5);
            v4[8];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f0();
FuzzerInjectionPoint(11);
const v10 = f0(f0, v9, v9);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(13);
f0(v9, v9, v10);
FuzzerInjectionPoint(14);