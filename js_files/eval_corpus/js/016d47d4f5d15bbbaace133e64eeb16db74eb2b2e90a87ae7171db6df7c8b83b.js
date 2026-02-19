
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
C2.unitDisplay = F0;
FuzzerInjectionPoint(7);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(9);
        const v9 = {};
FuzzerInjectionPoint(10);
        function f10() {
FuzzerInjectionPoint(11);
            const v11 = [-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871];
FuzzerInjectionPoint(12);
            v11.toLocaleString(2.220446049250313e-16, C2);
FuzzerInjectionPoint(13);
            return v11;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        v9.get = f10;
FuzzerInjectionPoint(16);
        const v14 = new Proxy(a8, v9);
FuzzerInjectionPoint(17);
        try { new v14(); } catch (e) {}
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C5(1073741823, C5);