
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        let v3 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(4);
        const t1 = v3.constructor;
FuzzerInjectionPoint(5);
        new t1(v3);
FuzzerInjectionPoint(6);
        return a2;
FuzzerInjectionPoint(7);
    },

};
FuzzerInjectionPoint(9);
try { v6.p(); } catch (e) {}