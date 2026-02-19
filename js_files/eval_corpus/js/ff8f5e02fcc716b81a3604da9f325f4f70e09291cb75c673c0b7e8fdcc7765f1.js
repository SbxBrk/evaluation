
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint16Array[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(5);
class C5 {

}
FuzzerInjectionPoint(7);
C5.currency = Uint16Array;
FuzzerInjectionPoint(8);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(10);
        const v12 = {};
FuzzerInjectionPoint(11);
        function f13() {
FuzzerInjectionPoint(12);
            ([-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871]).toLocaleString(2.220446049250313e-16, C5);
FuzzerInjectionPoint(13);
            return f13;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        v12.get = f13;
FuzzerInjectionPoint(16);
        const v17 = new Proxy(a11, v12);
FuzzerInjectionPoint(17);
        try { new v17(); } catch (e) {}
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C8(1073741823, C8);