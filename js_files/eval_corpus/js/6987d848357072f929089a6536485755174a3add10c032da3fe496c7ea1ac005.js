
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array);
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
C2.currency = v1;
FuzzerInjectionPoint(5);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(7);
        const v9 = {};
FuzzerInjectionPoint(8);
        function f10() {
FuzzerInjectionPoint(9);
            return ([-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871]).toLocaleString(2.220446049250313e-16, C2);
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        v9.get = f10;
FuzzerInjectionPoint(12);
        const v14 = new Proxy(a8, v9);
FuzzerInjectionPoint(13);
        try { new v14(this, v14, 2.220446049250313e-16); } catch (e) {}
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C5(1073741823, C5);