
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,16];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v6 = {

        p(a3, a4) {
FuzzerInjectionPoint(5);
            let v5 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            return v5;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v6[0] = v6;
FuzzerInjectionPoint(10);
    ("p").trimRight;
FuzzerInjectionPoint(11);
    const v9 = v0.valueOf();
FuzzerInjectionPoint(12);
    v9[0] = v9;
FuzzerInjectionPoint(13);
    const v10 = v6["p"]();
FuzzerInjectionPoint(14);
    const v11 = v10.constructor;
FuzzerInjectionPoint(15);
    v11.length;
FuzzerInjectionPoint(16);
    const v13 = v11.bind(v10);
FuzzerInjectionPoint(17);
    v13.toString();
FuzzerInjectionPoint(18);
    v13.d = v13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(23);
f1();