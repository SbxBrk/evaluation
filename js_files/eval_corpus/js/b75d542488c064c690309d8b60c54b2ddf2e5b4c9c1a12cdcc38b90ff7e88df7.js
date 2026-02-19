
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4() {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
            Math.trunc(a7);
FuzzerInjectionPoint(6);
            return f0;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f6();
FuzzerInjectionPoint(9);
        f6();
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
        f6(f6);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    new F4();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0, f0(f0, f0, f0));
FuzzerInjectionPoint(17);