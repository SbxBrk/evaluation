
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5) {
FuzzerInjectionPoint(3);
        function F6(a8, a9, a10) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
            this.e = a8;
FuzzerInjectionPoint(6);
            this.d = a10;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        const v11 = new F6(65535);
FuzzerInjectionPoint(9);
        const v12 = new F6(1756468331, a4, 1756468331);
FuzzerInjectionPoint(10);
        new F6(a4, v12, v11);
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v14 = new C2(1756468331, 65535);
FuzzerInjectionPoint(14);
new C2(v14, v14);
FuzzerInjectionPoint(15);
new C2();