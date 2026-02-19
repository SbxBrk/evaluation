
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v4 = Array(256);
FuzzerInjectionPoint(3);
    function F5() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F5();
FuzzerInjectionPoint(7);
    function f8() {
FuzzerInjectionPoint(8);
        for (const v9 of v4) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return F5;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f8();
FuzzerInjectionPoint(13);
    return Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);