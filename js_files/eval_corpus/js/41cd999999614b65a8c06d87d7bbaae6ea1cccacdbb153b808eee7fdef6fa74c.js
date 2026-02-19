
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v7 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            let v6 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(6);
            return v1;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    const v8 = v7.p();
FuzzerInjectionPoint(10);
    const v10 = {

        get f() {
FuzzerInjectionPoint(12);
            return v1;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    const v11 = v10.f;
FuzzerInjectionPoint(16);
    v11.clear(v8, f2, Set, v7, v11);
FuzzerInjectionPoint(17);
    return v11;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
gc();
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
class C17 {

}
FuzzerInjectionPoint(24);
const v22 = {

    ["buffer"](a20) {
FuzzerInjectionPoint(26);
        a20.localeCompare(C17, C17);
FuzzerInjectionPoint(27);
    },

};
FuzzerInjectionPoint(29);
v22.buffer("buffer");