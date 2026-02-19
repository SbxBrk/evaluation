
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
v1.__proto__ = C3;
FuzzerInjectionPoint(7);
new C3(C3, C3);
FuzzerInjectionPoint(8);
function f9(a10) {
FuzzerInjectionPoint(9);
    const v13 = {

        f: a10,

        [-4294967295](a12) {
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v13[65536] = v13;
FuzzerInjectionPoint(15);
    return v13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f9(C3);
FuzzerInjectionPoint(18);
f9();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);
[2.2382557858024164e+307,-3.1486796532599345e+307,1000000.0,-305.3430429173918,1000000000000.0,-441121.9968713613,-8.800639632516411,-2.220446049250313e-16];
FuzzerInjectionPoint(22);
[4294967296,64,-268435456,129,512,2083638636,9007199254740992,4,1034550994,0];