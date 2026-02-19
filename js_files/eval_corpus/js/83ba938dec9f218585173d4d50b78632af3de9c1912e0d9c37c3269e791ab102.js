
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = !BigUint64Array;
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
class C5 {

    o(a7, a8) {
FuzzerInjectionPoint(6);
        let v6 = this;
FuzzerInjectionPoint(7);
        C3 < a8;
FuzzerInjectionPoint(8);
        v6 -= 2397;
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
class C10 extends C5 {

    static ["d"];

}
FuzzerInjectionPoint(14);
function f11(a12, a13) {
FuzzerInjectionPoint(15);
    const v14 = { ...a12, e: C10, [a12]: C5 };
FuzzerInjectionPoint(16);
    const v15 = v14.e;
FuzzerInjectionPoint(17);
    v15.length = v15;
FuzzerInjectionPoint(18);
    const v16 = new v15();
FuzzerInjectionPoint(19);
    try { v16.o(); } catch (e) {}
FuzzerInjectionPoint(20);
    const t19 = v14.e;
FuzzerInjectionPoint(21);
    const v19 = new t19();
FuzzerInjectionPoint(22);
    v19.constructor;
FuzzerInjectionPoint(23);
    return v2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f11(v2);
FuzzerInjectionPoint(26);
f11(C10);
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(28);
f11(C3, v2);