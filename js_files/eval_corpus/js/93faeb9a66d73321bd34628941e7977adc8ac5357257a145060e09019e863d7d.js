
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return h;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(F1, "mutable", { configurable: true, get: f3 });
FuzzerInjectionPoint(8);
const v8 = {

    p(a5, a6) {
FuzzerInjectionPoint(10);
        let v7 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(11);
        return v7;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
const v11 = v8["p"]().constructor;
FuzzerInjectionPoint(15);
try { new v11(F1); } catch (e) {}