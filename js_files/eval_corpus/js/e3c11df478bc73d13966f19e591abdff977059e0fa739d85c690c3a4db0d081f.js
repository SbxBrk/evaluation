
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
C2.maximumSignificantDigits = v0;
FuzzerInjectionPoint(6);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(8);
        const v9 = {};
FuzzerInjectionPoint(9);
        function f10() {
FuzzerInjectionPoint(10);
            return ([-4.4519900753185013e+307,NaN,4.883454874593216,839917.2206815358,1.206737602405699,-1.7976931348623157e+308,2.220446049250313e-16,157437.46363550844,-1.0]).toLocaleString(2.220446049250313e-16, C2);
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        v9.get = f10;
FuzzerInjectionPoint(13);
        const v14 = new Proxy(a8, v9);
FuzzerInjectionPoint(14);
        v14.name;
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C5(288442191, C5);