
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        let v3 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(4);
        function f4(a5) {
FuzzerInjectionPoint(5);
            return a2;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        v3.constructor = f4;
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
v6.p();