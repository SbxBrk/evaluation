
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-268435456n];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
            const v11 = a10 & v1;
FuzzerInjectionPoint(6);
            v11 > v11;
FuzzerInjectionPoint(7);
            return f3;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        try { f7(a5, -268435456n, -268435456n); } catch (e) {}
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        return a6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
    f3();
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);