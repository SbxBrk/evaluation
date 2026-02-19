
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v6 = [2.220446049250313e-16];
FuzzerInjectionPoint(4);
    const v11 = {

        o(a8, a9) {
FuzzerInjectionPoint(6);
            return a8 >>> a8;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v11.o(16);
FuzzerInjectionPoint(10);
    v11.o(v6);
FuzzerInjectionPoint(11);
    const v14 = {};
FuzzerInjectionPoint(12);
    v14.f = v14;
FuzzerInjectionPoint(13);
    const v15 = v2[809];
FuzzerInjectionPoint(14);
    try { v15(v15); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(809);
FuzzerInjectionPoint(17);
f3(f3);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
f3(v2);