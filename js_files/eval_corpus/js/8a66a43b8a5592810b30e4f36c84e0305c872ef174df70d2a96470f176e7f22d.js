
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            const t0 = a2.constructor;
FuzzerInjectionPoint(5);
            const v5 = new t0();
FuzzerInjectionPoint(6);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
            v6.unscopables = v5;
FuzzerInjectionPoint(8);
            return v6;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v7["p"]("p").unscopables;
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(17);
v11();