
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function F3(a5, a6) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        function f7(a8) {
FuzzerInjectionPoint(5);
            arguments[0];
FuzzerInjectionPoint(6);
            const v12 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(7);
            v12.apply(v12, arguments);
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        f7(a2);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = new F3(a2, F3);
FuzzerInjectionPoint(14);
    try { v16.constructor(f0); } catch (e) {}
FuzzerInjectionPoint(15);
    return F3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
const v19 = f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v19, f0);
FuzzerInjectionPoint(21);