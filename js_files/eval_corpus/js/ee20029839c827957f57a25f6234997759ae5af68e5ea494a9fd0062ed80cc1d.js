
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v6 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            let v5 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(5);
            return v5;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    const v10 = v6["p"]().constructor.bind(129);
FuzzerInjectionPoint(9);
    try { v10(); } catch (e) {}
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v13 = f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(15);
v13();