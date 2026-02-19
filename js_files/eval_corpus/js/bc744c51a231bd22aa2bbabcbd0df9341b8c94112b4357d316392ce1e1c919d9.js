
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = {

    p(a3, a4) {
FuzzerInjectionPoint(6);
        let v5 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
        return v5;
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
const v9 = v6["p"]().constructor;
FuzzerInjectionPoint(11);
try { new v9(F0); } catch (e) {}