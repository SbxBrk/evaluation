
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-58621,-58621,-58621,-58621,-58621];
FuzzerInjectionPoint(2);
const v5 = new Proxy(v2, {});
FuzzerInjectionPoint(3);
class C6 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(5);
        v5[a9];
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v12 = new C6(-58621, 6);
FuzzerInjectionPoint(9);
const t8 = v12.constructor;
FuzzerInjectionPoint(10);
new t8(v5, -58621);