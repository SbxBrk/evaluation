
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
            const v14 = a11.toString().substr();
FuzzerInjectionPoint(5);
            v14.startsWith(v14);
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        try { f9(); } catch (e) {}
FuzzerInjectionPoint(8);
        f9(4, f9);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f4();
FuzzerInjectionPoint(11);
    f4();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);