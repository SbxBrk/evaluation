
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v4 = {

    valueOf() {
FuzzerInjectionPoint(5);
        this.__proto__ = C0;
FuzzerInjectionPoint(6);
        prototype(this, this, prototype, prototype, prototype);
FuzzerInjectionPoint(7);
        return prototype;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v11 = {

    n(a6, a7, a8) {
FuzzerInjectionPoint(12);
        const t0 = a7.valueOf;
FuzzerInjectionPoint(13);
        return t0(C0, a7, a8);
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
try { v11.n(v11, v4); } catch (e) {}