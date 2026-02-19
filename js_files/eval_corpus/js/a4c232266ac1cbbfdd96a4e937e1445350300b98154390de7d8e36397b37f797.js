
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        return ~(a6 >>> a6);
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = f3();
FuzzerInjectionPoint(6);
    f3(v9);
FuzzerInjectionPoint(7);
    const v13 = new Date(809);
FuzzerInjectionPoint(8);
    v13.setDate(157);
FuzzerInjectionPoint(9);
    return v13.setFullYear(809, v9, 809);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1(809);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(f1);
FuzzerInjectionPoint(15);