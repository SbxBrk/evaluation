
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(4);
class C5 {

    constructor(a7, a8, a9, a10) {
FuzzerInjectionPoint(6);
        a10.toLocaleString();
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v12 = new C5(C0, 5, C0, C0);
FuzzerInjectionPoint(10);
const t9 = v12.constructor;
FuzzerInjectionPoint(11);
new t9(C0, v2, 9, v2);