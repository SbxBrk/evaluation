
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        a3 % a3;
FuzzerInjectionPoint(4);
        const v5 = /W/dsgi;
FuzzerInjectionPoint(5);
        function f6(a7, a8) {
FuzzerInjectionPoint(6);
            a7.flags;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f6(v5);
FuzzerInjectionPoint(9);
        a3.valueOf = 7;
FuzzerInjectionPoint(10);
        return v5;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    try { f2(); } catch (e) {}
FuzzerInjectionPoint(13);
    return f2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);