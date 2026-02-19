
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
            constructor["NEGATIVE_INFINITY" + v6] = v6;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return F0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f2();
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
    f2();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F0();
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);