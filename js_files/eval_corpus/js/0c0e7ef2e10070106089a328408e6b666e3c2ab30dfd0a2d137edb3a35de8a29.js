
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a4.e = a3;
FuzzerInjectionPoint(5);
    this.g = a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = new F1(v0, v0);
FuzzerInjectionPoint(8);
const v6 = new F1(v5, v0);
FuzzerInjectionPoint(9);
const v7 = new F1(v6, v0);
FuzzerInjectionPoint(10);
const v11 = {

    get f() {
FuzzerInjectionPoint(12);
        try { JSON.stringify(v5); } catch (e) {}
FuzzerInjectionPoint(13);
        return v7;
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
const v12 = { ...v11 };