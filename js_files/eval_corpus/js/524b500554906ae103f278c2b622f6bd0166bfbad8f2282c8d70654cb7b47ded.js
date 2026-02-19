
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1.roundingIncrement = 5;
FuzzerInjectionPoint(4);
C1.maximumSignificantDigits = 5;
FuzzerInjectionPoint(5);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(7);
        const v8 = {};
FuzzerInjectionPoint(8);
        function f9() {
FuzzerInjectionPoint(9);
            ([-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871]).toLocaleString(2.220446049250313e-16, C1);
FuzzerInjectionPoint(10);
            return 5;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        v8.get = f9;
FuzzerInjectionPoint(13);
        const v13 = new Proxy(a7, v8);
FuzzerInjectionPoint(14);
        try { new v13(1073741823, v13, v13); } catch (e) {}
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C4(1073741823, C4);