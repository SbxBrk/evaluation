
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        try { new a3(f2); } catch (e) {}
FuzzerInjectionPoint(4);
        return a4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = new Promise(f2);
FuzzerInjectionPoint(7);
    v7.finally(a1);
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);