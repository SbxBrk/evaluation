
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v15 = {

        o(a6, a7) {
FuzzerInjectionPoint(5);
            a6.flatMap(a3, a6, this, this.undefined());
FuzzerInjectionPoint(6);
            class C11 extends [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2] {

            }
FuzzerInjectionPoint(8);
            return a6;
FuzzerInjectionPoint(9);
        },

        [a2](a13, a14) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    try { v15.o(); } catch (e) {}
FuzzerInjectionPoint(14);
    try { v15.o(v0); } catch (e) {}
FuzzerInjectionPoint(15);
    v15.undefined();
FuzzerInjectionPoint(16);
    return a3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();