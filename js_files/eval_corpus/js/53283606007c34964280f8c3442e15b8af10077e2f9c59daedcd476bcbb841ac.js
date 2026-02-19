
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    a1.name;
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        try { a4(); } catch (e) {}
FuzzerInjectionPoint(5);
        a6.arguments = a6;
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            f3(a5);
FuzzerInjectionPoint(8);
        } catch(e9) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3(a1, f0, f3);
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
    f3(f0, f3, f0);
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0(f0);
FuzzerInjectionPoint(18);