
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        const v9 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(5);
        const v10 = {};
FuzzerInjectionPoint(6);
        v9.apply(v9, arguments);
FuzzerInjectionPoint(7);
        function f12(a13, a14) {
FuzzerInjectionPoint(8);
            return 219 / a14;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f12(v10, arguments);
FuzzerInjectionPoint(11);
        return a4;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
    f5(F1);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F1();
FuzzerInjectionPoint(17);
new F1();
FuzzerInjectionPoint(18);