
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    let [v3] = v1;
FuzzerInjectionPoint(4);
    const v10 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            const t0 = a5.constructor;
FuzzerInjectionPoint(7);
            new t0(a6);
FuzzerInjectionPoint(8);
            let v9 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(9);
            return v9;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    const v12 = v10["p"]("p", "p");
FuzzerInjectionPoint(13);
    v12.value;
FuzzerInjectionPoint(14);
    v12.valueOf();
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(20);
v15();