
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-256,268435440,-3,65536,-866021261,-128,-128,894430100,-65536,14];
FuzzerInjectionPoint(2);
const v11 = {

    [v0](a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = [-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467];
FuzzerInjectionPoint(5);
        with (/\11/msgiy) {
FuzzerInjectionPoint(6);
            v7 != source;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    },

    __proto__: v0,

};
FuzzerInjectionPoint(11);
v11.length = v11;
FuzzerInjectionPoint(12);
const v17 = {

    p(a13, a14) {
FuzzerInjectionPoint(14);
        let v15 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(15);
        return v15.valueOf();
FuzzerInjectionPoint(16);
    },

};
FuzzerInjectionPoint(18);
v17["p"]();