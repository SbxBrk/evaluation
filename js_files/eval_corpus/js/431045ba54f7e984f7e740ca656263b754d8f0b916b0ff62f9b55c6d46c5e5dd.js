
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [6,6,6,6,6];
FuzzerInjectionPoint(2);
const v6 = new Proxy(v3, {});
FuzzerInjectionPoint(3);
class C7 {

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(5);
        v6[a10];
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v13 = new C7(-58621, 6);
FuzzerInjectionPoint(9);
const t8 = v13.constructor;
FuzzerInjectionPoint(10);
new t8(9223372036854775807, 9223372036854775807);