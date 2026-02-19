
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(7);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
            return v6;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    const v9 = v7["p"]();
FuzzerInjectionPoint(12);
    v9[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(13);
    const v12 = v9.constructor;
FuzzerInjectionPoint(14);
    Object.defineProperty(v12, "value", { configurable: true, enumerable: true, value: v9 });
FuzzerInjectionPoint(15);
    try { new v12(v12); } catch (e) {}
FuzzerInjectionPoint(16);
    return v7;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2();