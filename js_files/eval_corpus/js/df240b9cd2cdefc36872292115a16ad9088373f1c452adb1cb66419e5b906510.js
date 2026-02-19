
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v2 = /(ab)/dvs;
FuzzerInjectionPoint(4);
        v2.b = v2;
FuzzerInjectionPoint(5);
        const v3 = typeof f1;
FuzzerInjectionPoint(6);
        function f4() {
FuzzerInjectionPoint(7);
            return f4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v5 = f4.constructor(f0);
FuzzerInjectionPoint(10);
        v5 ?? v5;
FuzzerInjectionPoint(11);
        return v3;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
    return f1();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);