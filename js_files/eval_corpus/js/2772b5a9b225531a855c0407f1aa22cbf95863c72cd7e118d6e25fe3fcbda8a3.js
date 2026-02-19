
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7(a8) {
FuzzerInjectionPoint(4);
        try { Reflect.construct(-1000.0, arguments); } catch (e) {}
FuzzerInjectionPoint(5);
        return -1000.0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f7();
FuzzerInjectionPoint(8);
    f7(-1000.0);
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(10);
    f7(a6);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F1();
FuzzerInjectionPoint(13);