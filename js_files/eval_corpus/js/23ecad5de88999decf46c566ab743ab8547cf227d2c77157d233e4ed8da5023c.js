
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,0.7450776787292706,2.2250738585072014e-308,-1000.0,-117.61858385497612,-46844.24190719484,1.5586213738445479e+308,-4.208198633761642];
FuzzerInjectionPoint(2);
const v1 = [-1.7976931348623157e+308,NaN,0.6422422131809975,1.7976931348623157e+308];
FuzzerInjectionPoint(3);
const v5 = {

    toString(a3, a4) {
FuzzerInjectionPoint(5);
        return this;
FuzzerInjectionPoint(6);
    },

};
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    const v12 = {

        ...a8,

        __proto__: v0,

        p(a10, a11) {
FuzzerInjectionPoint(13);
            return v1;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v12;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f6(v1, f6(v0, v5));