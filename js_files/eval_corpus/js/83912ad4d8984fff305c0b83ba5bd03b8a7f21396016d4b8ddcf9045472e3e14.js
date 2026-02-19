
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    gc({});
FuzzerInjectionPoint(5);
    const v16 = {

        ["e"](a11, a12, a13, a14) {
FuzzerInjectionPoint(7);
            a13[3] = this;
FuzzerInjectionPoint(8);
            a13.unshift(a14);
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v16.e(v0, 52859, v0);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v18 = new F1();
FuzzerInjectionPoint(14);
const v19 = v18.constructor;
FuzzerInjectionPoint(15);
new v19(v0, v0, v19);
FuzzerInjectionPoint(16);
const v21 = v18.constructor;
FuzzerInjectionPoint(17);
new v21(v19, v21, v21, v18);