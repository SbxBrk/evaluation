
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        let v3 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(4);
        try { v3.constructor(a2, a2, a2, v3); } catch (e) {}
FuzzerInjectionPoint(5);
        return v3;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
v5["p"]();