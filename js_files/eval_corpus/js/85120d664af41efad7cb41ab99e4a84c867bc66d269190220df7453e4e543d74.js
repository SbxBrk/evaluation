
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v5 = {

        p(a2, a3) {

            let v4 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            return v4;

        },

    };

    const v7 = v5.p().type();

    const v10 = v5["p"]().constructor;

    new v10(v7);

    return v10;

}

f0();