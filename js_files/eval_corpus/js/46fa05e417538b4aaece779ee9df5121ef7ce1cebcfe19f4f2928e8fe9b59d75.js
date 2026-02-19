
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 0.9926807076250675;
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v18 = {

        m(a9, a10) {
FuzzerInjectionPoint(5);
            v2 /= a9;
FuzzerInjectionPoint(6);
            function F11(a13, a14, a15) {
FuzzerInjectionPoint(7);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
                a14.toLocaleString();
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            new F11(a10, a10);
FuzzerInjectionPoint(11);
            return a5;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v18.m(a7, a7);
FuzzerInjectionPoint(15);
    return a7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v20 = f4(-1.7607317254701084e+307, true, -1.7607317254701084e+307);
FuzzerInjectionPoint(18);
f4(-1.7607317254701084e+307, true, 20074);
FuzzerInjectionPoint(19);
f4(-1.7607317254701084e+307, v20, v2);