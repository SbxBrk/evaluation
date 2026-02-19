
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {

    get g() {
FuzzerInjectionPoint(3);
        this.__proto__ = this;
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
v1[Symbol.unscopables] = v1;
FuzzerInjectionPoint(8);
with (v1) {
FuzzerInjectionPoint(9);
    try { g(g, g, g); } catch (e) {}
FuzzerInjectionPoint(10);
}