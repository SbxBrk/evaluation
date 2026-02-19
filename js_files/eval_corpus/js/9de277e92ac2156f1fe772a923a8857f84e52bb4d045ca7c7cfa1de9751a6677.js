
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(3);
        if (v5 == v5) {
FuzzerInjectionPoint(4);
            a4 = v5;
FuzzerInjectionPoint(5);
        } else {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        a2 = NaN;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
Math.valueOf = f1;
FuzzerInjectionPoint(13);
Math.log10(Math);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);