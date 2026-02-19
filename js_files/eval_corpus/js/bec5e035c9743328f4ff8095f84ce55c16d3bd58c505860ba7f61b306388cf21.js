
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    p(a1, a2) {

        let v3 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

        return v3;

    },

};

v4["p"]().type();