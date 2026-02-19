
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
const v9 = {

    valueOf(a3, a4) {
FuzzerInjectionPoint(4);
        gc({ type: "minor" });
FuzzerInjectionPoint(5);
    },

    [1073741824]: 1073741824,

};
FuzzerInjectionPoint(8);
v0 = v9;
FuzzerInjectionPoint(9);
function f10(a11, a12) {
FuzzerInjectionPoint(10);
    const v26 = {

        ...a11,

        get c() {
FuzzerInjectionPoint(13);
            function F14(a16, a17) {
FuzzerInjectionPoint(14);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
                const v18 = this.constructor;
FuzzerInjectionPoint(16);
                try { new v18(v18); } catch (e) {}
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            new F14();
FuzzerInjectionPoint(19);
            new F14();
FuzzerInjectionPoint(20);
            Math.tan();
FuzzerInjectionPoint(21);
            Math.trunc();
FuzzerInjectionPoint(22);
            a12 << this;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    return v26;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f10(f10(v9), v9);
FuzzerInjectionPoint(28);
class C29 {

}