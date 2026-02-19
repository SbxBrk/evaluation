
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    [-1.7976931348623157e+308] = -1.7976931348623157e+308;

}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    new C1(Uint8Array);
FuzzerInjectionPoint(6);
    const v11 = {

        [a3](a9, a10) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2, C1, C1);
FuzzerInjectionPoint(13);
const v13 = f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v13, v13, v13);