
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    arguments.b = arguments;
FuzzerInjectionPoint(3);
    function F3(a5, a6, a7) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F3();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f0(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v9);
FuzzerInjectionPoint(12);