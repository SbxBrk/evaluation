
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        set e(a4) {
FuzzerInjectionPoint(4);
        },

        ..."Ru",

        p(a6, a7) {
FuzzerInjectionPoint(7);
            let v8 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
function f11(a12, a13) {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f11(f0);
FuzzerInjectionPoint(15);
function f17() {
FuzzerInjectionPoint(16);
    const v18 = { ...null, __proto__: null };
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f17();
FuzzerInjectionPoint(19);
const t17 = [2.220446049250313e-16];
FuzzerInjectionPoint(20);
t17.length = 3698;
FuzzerInjectionPoint(21);
const v32 = {

    f: -4294967295,

    [-4294967295](a31) {

    },

};
FuzzerInjectionPoint(26);
v32[65536] = v32;
FuzzerInjectionPoint(27);
Int32Array.valueOf = f17;
FuzzerInjectionPoint(28);
function F34(a36) {
FuzzerInjectionPoint(29);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
gc();