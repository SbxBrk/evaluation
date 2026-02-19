
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        const v8 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(5);
        const v9 = { d: arguments, ...arguments };
FuzzerInjectionPoint(6);
        return v8.apply(v8, arguments);
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(9);
    f4(F0);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F0();
FuzzerInjectionPoint(12);
new F0(F0, F0);
FuzzerInjectionPoint(13);