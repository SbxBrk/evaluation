
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,-5.0];
FuzzerInjectionPoint(2);
let v2 = v0[Uint8Array];
FuzzerInjectionPoint(3);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v13 = {

        m(a9, a10, a11, a12) {
FuzzerInjectionPoint(6);
            return a4;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v13;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f14(a15, a16) {
FuzzerInjectionPoint(12);
    let v17 = f3.call(a15, a15, v2, v0, Uint8Array);
FuzzerInjectionPoint(13);
    const v18 = v17.m();
FuzzerInjectionPoint(14);
    for (let i = 0; i < 250; i++) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    if (v18 !== a16) {
FuzzerInjectionPoint(17);
        v2 = v18;
FuzzerInjectionPoint(18);
    } else {
FuzzerInjectionPoint(19);
        v17 = a15;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return v2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f14();
FuzzerInjectionPoint(24);
f14();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(26);
f14();