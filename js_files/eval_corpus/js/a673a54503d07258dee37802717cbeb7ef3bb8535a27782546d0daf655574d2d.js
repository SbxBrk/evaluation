
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,16];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v7 = {

        ..."M",

        p(a4, a5) {
FuzzerInjectionPoint(6);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(7);
            return v6;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v7[0] = v7;
FuzzerInjectionPoint(11);
    ("p").replace(f2, v0).valueOf();
FuzzerInjectionPoint(12);
    const v11 = v7["p"]();
FuzzerInjectionPoint(13);
    const v13 = v11.constructor.bind(v11);
FuzzerInjectionPoint(14);
    try { v13(); } catch (e) {}
FuzzerInjectionPoint(15);
    v13.d = v13;
FuzzerInjectionPoint(16);
    return f2;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
const v16 = f2();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(21);
v16();