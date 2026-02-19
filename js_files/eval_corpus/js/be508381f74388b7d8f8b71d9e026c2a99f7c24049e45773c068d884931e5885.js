
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        function f4(a5, a6) {
FuzzerInjectionPoint(4);
            function F7(a9, a10) {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
                function f11(a12) {
FuzzerInjectionPoint(7);
                    arguments[0];
FuzzerInjectionPoint(8);
                    const v16 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(9);
                    return v16.apply(v16, arguments);
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                f11(a5);
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            new F7(C0, C0);
FuzzerInjectionPoint(14);
            return a6;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        const v20 = f4();
FuzzerInjectionPoint(17);
        f4(a3, v20);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(19);
        f4(v20, a2);
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C0(C0, C0);