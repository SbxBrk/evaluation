
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
v1.__proto__ = C2;
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    const v8 = {

        f: a5,

        [-4294967295](a7) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v8.f = v8;
FuzzerInjectionPoint(12);
    v8[65536] = v8;
FuzzerInjectionPoint(13);
    return v8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4(-4294967295);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();