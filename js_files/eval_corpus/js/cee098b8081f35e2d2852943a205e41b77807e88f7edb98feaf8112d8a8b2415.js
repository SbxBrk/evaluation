
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    [Symbol]() {
FuzzerInjectionPoint(3);
    },

};
FuzzerInjectionPoint(5);
function F3(a5, a6) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(F3, F3);
FuzzerInjectionPoint(9);
class C10 {

}
FuzzerInjectionPoint(11);
const v11 = { [C10]: Math, 2147483649: Math };
FuzzerInjectionPoint(12);
const v17 = {

    ["a"](a13, a14, a15, a16) {
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
class C19 extends Date {

    constructor(a21, a22, a23, a24) {
FuzzerInjectionPoint(18);
        for (let v25 = 0; v25 < 5; v25++) {
FuzzerInjectionPoint(19);
            const v28 = Array(22772);
FuzzerInjectionPoint(20);
            v28[34] = v25;
FuzzerInjectionPoint(21);
            const v29 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(22);
            const v30 = { [v28]: v29 };
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        super();
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
new C19();