
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(3);
FuzzerInjectionPoint(3);
const v8 = new Set();
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    let [v10] = v8;
FuzzerInjectionPoint(6);
    const v18 = {

        p(a12, a13) {
FuzzerInjectionPoint(8);
            const t0 = v4.constructor;
FuzzerInjectionPoint(9);
            new t0(a13);
FuzzerInjectionPoint(10);
            a12.e = a12;
FuzzerInjectionPoint(11);
            a13[0];
FuzzerInjectionPoint(12);
            let v17 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    try { v18.p(BigUint64Array, 1073741824); } catch (e) {}
FuzzerInjectionPoint(16);
    return f9;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const t17 = f9();
FuzzerInjectionPoint(19);
t17();