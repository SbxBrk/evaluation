
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
C3.currencyDisplay = f0;
FuzzerInjectionPoint(7);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(9);
        const v10 = {};
FuzzerInjectionPoint(10);
        function f11() {
FuzzerInjectionPoint(11);
            return ([-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871]).toLocaleString(2.220446049250313e-16, C3);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        v10.get = f11;
FuzzerInjectionPoint(14);
        const v15 = new Proxy(a9, v10);
FuzzerInjectionPoint(15);
        try { new v15(); } catch (e) {}
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C6(1073741823, C6);