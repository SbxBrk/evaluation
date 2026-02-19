
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { a: 61727 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
const v4 = f0();
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    return v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C7 extends f5 {

    constructor(a9, a10) {
FuzzerInjectionPoint(11);
        super();
FuzzerInjectionPoint(12);
        v4.a -= this;
FuzzerInjectionPoint(13);
        Object.defineProperty(v3, v4, { enumerable: true, get: f5, set: f0 });
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C7(f0, C7);