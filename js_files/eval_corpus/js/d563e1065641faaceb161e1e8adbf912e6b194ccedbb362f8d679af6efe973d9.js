
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
C1.maximumSignificantDigits = 5;
FuzzerInjectionPoint(4);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(6);
        const v8 = {};
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
            ([-4.4519900753185013e+307,NaN,4.883454874593216,839917.2206815358,1.206737602405699,-1.7976931348623157e+308,2.220446049250313e-16,157437.46363550844,-1.0]).toLocaleString(2.220446049250313e-16, C1);
FuzzerInjectionPoint(9);
            return a7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        v8.get = f9;
FuzzerInjectionPoint(12);
        const v13 = new Proxy(a7, v8);
FuzzerInjectionPoint(13);
        try { new v13(); } catch (e) {}
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C4(288442191, C4);