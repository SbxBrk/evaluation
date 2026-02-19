
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F10() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v20 = {

    p(a13, a14) {
FuzzerInjectionPoint(6);
        const v17 = new Proxy(F10, {});
FuzzerInjectionPoint(7);
        v17.arguments = v17;
FuzzerInjectionPoint(8);
        const t2 = "-11";
FuzzerInjectionPoint(9);
        delete t2?.length;
FuzzerInjectionPoint(10);
        let v19 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(11);
        return v19;
FuzzerInjectionPoint(12);
    },

};
FuzzerInjectionPoint(14);
v20.p();
FuzzerInjectionPoint(15);
const v24 = v20["p"]().constructor;
FuzzerInjectionPoint(16);
try { new v24(8661n, BigUint64Array, 8661n); } catch (e) {}