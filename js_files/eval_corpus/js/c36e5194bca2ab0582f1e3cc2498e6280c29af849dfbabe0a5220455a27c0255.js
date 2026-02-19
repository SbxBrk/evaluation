
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
            a9 % a9;
FuzzerInjectionPoint(5);
            return f6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f6(a4, -268435456n, -268435456n);
FuzzerInjectionPoint(8);
        return f6();
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    f2(f2, f2, f1);
FuzzerInjectionPoint(12);
    return -268435456n;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);