
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    p(a1, a2) {
FuzzerInjectionPoint(3);
        let v3 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(4);
        return v3;
FuzzerInjectionPoint(5);
    },

};
FuzzerInjectionPoint(7);
function F5(a7, a8) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C9 extends F5 {

}
FuzzerInjectionPoint(12);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(13);
    C9["p" + v10] = v10;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
v4["p"]();