
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            arguments.e = arguments;
FuzzerInjectionPoint(5);
            try { Uint8ClampedArray.apply(Uint8ClampedArray, arguments); } catch (e) {}
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f5.apply();
FuzzerInjectionPoint(8);
        f5();
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
    return a1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f0(f0);
FuzzerInjectionPoint(15);
t13();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);