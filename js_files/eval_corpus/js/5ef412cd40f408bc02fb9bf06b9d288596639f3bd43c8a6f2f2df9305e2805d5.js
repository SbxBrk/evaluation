
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    get unscopables() {
FuzzerInjectionPoint(3);
        const v2 = this.constructor;
FuzzerInjectionPoint(4);
        try { v2.defineProperties(Uint16Array, this); } catch (e) {}
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
        return a9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f6(f5, Uint16Array, f6);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f11(a12) {
FuzzerInjectionPoint(15);
    return a12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(v4, "set", { get: f5, set: f11 });
FuzzerInjectionPoint(18);
v4.unscopables;