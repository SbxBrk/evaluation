
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function F4(a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        let v7 = undefined;
FuzzerInjectionPoint(5);
        const v11 = new WeakSet([[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]]);
FuzzerInjectionPoint(6);
        gc("async");
FuzzerInjectionPoint(7);
        v7 = v11;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new F4(a3);
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0(f0(), f0, f0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);