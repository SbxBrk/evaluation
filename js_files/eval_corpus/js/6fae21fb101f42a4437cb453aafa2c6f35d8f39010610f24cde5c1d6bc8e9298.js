
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return Reflect.construct(Uint16Array, Reflect, F3, Reflect, Uint16Array);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);