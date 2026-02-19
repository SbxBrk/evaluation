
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
    const v8 = v5["p"]().__proto__;
FuzzerInjectionPoint(9);
    const v9 = v8.constructor;
FuzzerInjectionPoint(10);
    try { new v9(v8); } catch (e) {}
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();