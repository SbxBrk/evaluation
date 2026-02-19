
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        if (this < v6) {
FuzzerInjectionPoint(5);
            v5[8];
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v5.toString();
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(this, this, this);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1());
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);