
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-1000.0,0.7450776787292706,2.2250738585072014e-308,-1000.0,-117.61858385497612,-46844.24190719484,1.5586213738445479e+308,-4.208198633761642];
FuzzerInjectionPoint(3);
    const v2 = [-1.7976931348623157e+308,NaN,0.6422422131809975,1.7976931348623157e+308];
FuzzerInjectionPoint(4);
    function f3(a4, a5) {
FuzzerInjectionPoint(5);
        const v9 = {

            ...a5,

            __proto__: v1,

            p(a7, a8) {
FuzzerInjectionPoint(9);
                return a4;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return v9;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f3(v2, f3(v1, f0));
FuzzerInjectionPoint(15);
    return v1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();