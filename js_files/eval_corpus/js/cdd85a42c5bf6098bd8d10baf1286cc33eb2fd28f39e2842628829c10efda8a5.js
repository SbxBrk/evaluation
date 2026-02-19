
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
            const v11 = {};
FuzzerInjectionPoint(5);
            return `bigint${v11}-2${v11}x4Mx${4294967296}Osvx${f3}join`;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f7(f3, f7());
FuzzerInjectionPoint(8);
        return a5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f3(f3(), a1);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);