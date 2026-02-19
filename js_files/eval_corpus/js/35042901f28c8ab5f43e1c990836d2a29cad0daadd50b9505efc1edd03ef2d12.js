
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = {

    toString(a2, a3) {
FuzzerInjectionPoint(6);
        Object.defineProperty(a3, f0, { configurable: true, set: f0 });
FuzzerInjectionPoint(7);
        return f0;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v6 = this.console;
FuzzerInjectionPoint(11);
try { v6.context(v4); } catch (e) {}