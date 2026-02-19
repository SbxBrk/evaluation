
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = a2 ?? a2;
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return a2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f5(a6) {
FuzzerInjectionPoint(7);
        v3 >>> a6;
FuzzerInjectionPoint(8);
        return a6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    ([-4.0,f4]).some(f5);
FuzzerInjectionPoint(11);
    return a2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
const v11 = f1();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v11);
FuzzerInjectionPoint(17);