
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1.minimumIntegerDigits = 37993;
FuzzerInjectionPoint(4);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(6);
        const v8 = {};
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
            ([-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871]).toLocaleString(2.220446049250313e-16, C1);
FuzzerInjectionPoint(9);
            return 37993;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        v8.get = f9;
FuzzerInjectionPoint(12);
        const v13 = new Proxy(a7, v8);
FuzzerInjectionPoint(13);
        try { new v13(v13, a6, v13, C4, a6); } catch (e) {}
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C4(1073741823, C4);