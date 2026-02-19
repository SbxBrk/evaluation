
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
const v7 = f0(Uint8ClampedArray, f0);
FuzzerInjectionPoint(9);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
    a11 = Uint8ClampedArray;
FuzzerInjectionPoint(11);
    const v12 = v7.a;
FuzzerInjectionPoint(12);
    v7.c;
FuzzerInjectionPoint(13);
    let {...v14} = v7;
FuzzerInjectionPoint(14);
    const v15 = %WasmArray();
FuzzerInjectionPoint(15);
    v14.c / v14.e;
FuzzerInjectionPoint(16);
    a11--;
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8(v7, Uint8ClampedArray, v7);
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(22);
f8();