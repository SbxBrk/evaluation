
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        set g(a4) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v7 = f0();
FuzzerInjectionPoint(9);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
    a11 = Uint8ClampedArray;
FuzzerInjectionPoint(11);
    const v12 = v7.a;
FuzzerInjectionPoint(12);
    const v16 = new Uint16Array();
FuzzerInjectionPoint(13);
    v16[Symbol.isConcatSpreadable] = 12;
FuzzerInjectionPoint(14);
    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).concat();
FuzzerInjectionPoint(15);
    v7.c;
FuzzerInjectionPoint(16);
    let {...v22} = v7;
FuzzerInjectionPoint(17);
    v22 / v22.e;
FuzzerInjectionPoint(18);
    a11--;
FuzzerInjectionPoint(19);
    return v12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f8();
FuzzerInjectionPoint(22);
f8();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(24);
f8();