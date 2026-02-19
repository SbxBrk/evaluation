
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 {

}
FuzzerInjectionPoint(6);
C5.localeMatcher = f0;
FuzzerInjectionPoint(7);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(9);
        const v12 = {};
FuzzerInjectionPoint(10);
        function f13() {
FuzzerInjectionPoint(11);
            const v14 = [-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871];
FuzzerInjectionPoint(12);
            v14.toLocaleString(2.220446049250313e-16, C5);
FuzzerInjectionPoint(13);
            return v14;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        v12.get = f13;
FuzzerInjectionPoint(16);
        const v17 = new Proxy(a11, v12);
FuzzerInjectionPoint(17);
        try { new v17(a10, a11, 2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C8(1073741823, C8);