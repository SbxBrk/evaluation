
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1955];
FuzzerInjectionPoint(2);
function F2(a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    gc({});
FuzzerInjectionPoint(5);
    const v17 = {

        ["e"](a12, a13, a14, a15) {
FuzzerInjectionPoint(7);
            a14.unshift(a15);
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v17.e(v1, 52859, v1, v17);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v19 = new F2(1955, 1955);
FuzzerInjectionPoint(13);
const v20 = v19.constructor;
FuzzerInjectionPoint(14);
const v21 = new v20(F2, v20, F2);
FuzzerInjectionPoint(15);
const v22 = v19.constructor;
FuzzerInjectionPoint(16);
new v22(1955, F2, v1, v21, v22);