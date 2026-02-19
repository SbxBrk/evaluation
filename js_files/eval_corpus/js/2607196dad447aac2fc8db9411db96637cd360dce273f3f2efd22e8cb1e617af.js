
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f9(a10) {
FuzzerInjectionPoint(5);
            try { Reflect.construct(-1000.0, arguments); } catch (e) {}
FuzzerInjectionPoint(6);
            return a1;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f9();
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v15 = new F3();
FuzzerInjectionPoint(11);
    return v15;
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