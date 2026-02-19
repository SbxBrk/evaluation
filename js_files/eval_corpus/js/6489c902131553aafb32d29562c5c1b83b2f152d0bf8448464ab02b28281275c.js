
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a4 === a4;
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        let v9 = v5 * (a7 / a7);
FuzzerInjectionPoint(5);
        return v9--;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6(255);
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f1(255, 255, f1);
FuzzerInjectionPoint(11);
const v13 = v12();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(v13, 255, v12);
FuzzerInjectionPoint(14);