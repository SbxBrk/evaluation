
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v6 = {

        __proto__: null,

        n() {
FuzzerInjectionPoint(6);
            super.a &= this;
FuzzerInjectionPoint(7);
            return null;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    try { v6.n(this, F0); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F0();