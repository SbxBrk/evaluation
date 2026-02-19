
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [268435456,65535,268435439,-695270664];
FuzzerInjectionPoint(2);
const v3 = [-1861568904,-64983,-1449];
FuzzerInjectionPoint(3);
const v4 = [-5,4,-40171];
FuzzerInjectionPoint(4);
Date.call();
FuzzerInjectionPoint(5);
function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
    a11.with();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f7(v2, f7, 1000000000.0, v3);
FuzzerInjectionPoint(9);
function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(10);
    const v24 = {

        __proto__: a15,

        [-2.220446049250313e-16](a20, a21, a22, a23) {
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v24;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f14.prototype = f14;
FuzzerInjectionPoint(18);
f14(v4)[0];
FuzzerInjectionPoint(19);
f14(v2);
FuzzerInjectionPoint(20);
class C28 {

}
FuzzerInjectionPoint(22);
const v29 = { __proto__: C28 };