
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = { __proto__: this };
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
class C5 extends C0 {

    #d = C0;

}
FuzzerInjectionPoint(9);
const v6 = new C5();
FuzzerInjectionPoint(10);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(11);
    ({}).constructor.freeze(v6);
FuzzerInjectionPoint(12);
    return v6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f7(f7, v6, f7);
FuzzerInjectionPoint(15);
f7(C0, v6, f7);