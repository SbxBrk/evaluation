
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v5 = {

        c: -994269565,

        h: -994269565,

        b: -2.2250738585072014e-308,

        p(a4) {
FuzzerInjectionPoint(7);
            return -2.2250738585072014e-308;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C6 extends f0 {

    #e;

}
FuzzerInjectionPoint(15);
const v7 = new C6();
FuzzerInjectionPoint(16);
const t15 = { __proto__: v7 };
FuzzerInjectionPoint(17);
t15[3356244381] = f0;