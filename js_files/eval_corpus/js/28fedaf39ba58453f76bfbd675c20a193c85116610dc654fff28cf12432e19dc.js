
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a4 === a4;
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        let v9 = v5 % (a7 / a7);
FuzzerInjectionPoint(5);
        v9--;
FuzzerInjectionPoint(6);
        return 255;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f6(255);
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const t10 = f1(255, f1, 255);
FuzzerInjectionPoint(12);
t10();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);