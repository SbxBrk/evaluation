
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a3++;
FuzzerInjectionPoint(3);
    const v5 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        if (v6 < v6) {
FuzzerInjectionPoint(6);
            v5[8];
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0());
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);