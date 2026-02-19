
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [6,6];
FuzzerInjectionPoint(2);
const v7 = new Proxy(v4, {});
FuzzerInjectionPoint(3);
class C8 {

    constructor(a10, a11, a12) {
FuzzerInjectionPoint(5);
        v7[a11];
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v14 = new C8(-58621, 6);
FuzzerInjectionPoint(9);
const t8 = v14.constructor;
FuzzerInjectionPoint(10);
const v16 = new t8();
FuzzerInjectionPoint(11);
const t10 = v16.constructor;
FuzzerInjectionPoint(12);
new t10(25813, 442.97492395361564);