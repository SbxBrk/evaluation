
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v14 = {

        [a5](a9, a10) {
FuzzerInjectionPoint(6);
        },

        p(a12, a13) {
FuzzerInjectionPoint(8);
            return 85;
FuzzerInjectionPoint(9);
        },

        f: 0,

        d: 85,

        g: C0,

    };
FuzzerInjectionPoint(14);
    v14.includes = a5;
FuzzerInjectionPoint(15);
    try { v14.includes(85, a7, a7); } catch (e) {}
FuzzerInjectionPoint(16);
    return 85;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f4(85);
FuzzerInjectionPoint(19);
f4(BigInt64Array);
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(22);
f4();