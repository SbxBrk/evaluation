
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = C2.constructor;
FuzzerInjectionPoint(5);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(7);
        const v9 = {};
FuzzerInjectionPoint(8);
        function f10() {
FuzzerInjectionPoint(9);
            return a7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        v9.get = f10;
FuzzerInjectionPoint(12);
        const v12 = new Proxy(a8, v9);
FuzzerInjectionPoint(13);
        try { new v12(); } catch (e) {}
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
const v14 = new C5(1073741823, C5);
FuzzerInjectionPoint(17);
const t16 = v14.constructor;
FuzzerInjectionPoint(18);
const v16 = new t16(Uint8Array, v0);
FuzzerInjectionPoint(19);
const t18 = v16.constructor;
FuzzerInjectionPoint(20);
new t18(v3, v3);