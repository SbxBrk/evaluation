
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        p(a2, a3) {
FuzzerInjectionPoint(4);
            let v4 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(5);
            return v4;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    const v9 = v5["p"]().constructor.bind("p");
FuzzerInjectionPoint(9);
    try { v9(v9); } catch (e) {}
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v12 = f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(15);
v12();