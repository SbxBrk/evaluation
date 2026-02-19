
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static c = "8";

    static #a;

}
FuzzerInjectionPoint(5);
const v4 = new C3();
FuzzerInjectionPoint(6);
const v5 = new C3();
FuzzerInjectionPoint(7);
class C6 extends C3 {

    constructor(a8, a9, a10, a11) {
FuzzerInjectionPoint(9);
        super();
FuzzerInjectionPoint(10);
        try { C3.replaceAll(a11, this, "size", "size"); } catch (e) {}
FuzzerInjectionPoint(11);
        gc();
FuzzerInjectionPoint(12);
    }

    static #d = C3;

    static 1000;

    static #h = "8";

}
FuzzerInjectionPoint(17);
const v15 = new C6(v5, v4, C3, v5);
FuzzerInjectionPoint(18);
new C6(v15, v5, v4);
FuzzerInjectionPoint(19);
function f17(a18, a19, a20) {
FuzzerInjectionPoint(20);
    const v21 = a20 >>> a20;
FuzzerInjectionPoint(21);
    v21 - v21;
FuzzerInjectionPoint(22);
    return v21;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f17();
FuzzerInjectionPoint(25);
f17();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(27);
f17();