
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    new Array(C1);
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C1 });
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4(f0);
FuzzerInjectionPoint(10);
    f4(f4);
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    return Array;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();