
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl.DurationFormat;
FuzzerInjectionPoint(2);
const v3 = new v2();
FuzzerInjectionPoint(3);
const v4 = v3.constructor;
FuzzerInjectionPoint(4);
class C6 {

    constructor(a8, a9) {
FuzzerInjectionPoint(6);
        const v10 = {};
FuzzerInjectionPoint(7);
        function f11() {
FuzzerInjectionPoint(8);
            return a8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        v10.get = f11;
FuzzerInjectionPoint(11);
        const v13 = new Proxy(a9, v10);
FuzzerInjectionPoint(12);
        try { new v13(1073741823, v2, v10, v13); } catch (e) {}
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v15 = new C6(1073741823, C6);
FuzzerInjectionPoint(16);
const t15 = v15.constructor;
FuzzerInjectionPoint(17);
new t15(v4, v4);