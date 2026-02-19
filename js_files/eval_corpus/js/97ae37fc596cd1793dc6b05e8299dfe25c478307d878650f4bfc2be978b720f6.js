
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v4 = v1.constructor.bind();
FuzzerInjectionPoint(7);
    Object.defineProperty(v4, "toString", { writable: true, configurable: true, value: f2 });
FuzzerInjectionPoint(8);
    v4.toString();
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);