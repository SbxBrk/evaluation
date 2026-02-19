
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(-9007199254740992) ** 1;
FuzzerInjectionPoint(2);
const v9 = [2.220446049250313e-16];
FuzzerInjectionPoint(3);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(4);
    const v24 = {

        o(a15, a16) {
FuzzerInjectionPoint(6);
            a15.flatMap(a12, a15, this, this.undefined());
FuzzerInjectionPoint(7);
            return gc();
FuzzerInjectionPoint(8);
        },

        [a11](a22, a23) {
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    try { v24.o(); } catch (e) {}
FuzzerInjectionPoint(13);
    try { v24.o(v9); } catch (e) {}
FuzzerInjectionPoint(14);
    v24.undefined();
FuzzerInjectionPoint(15);
    return Float64Array;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f28(a29, a30, a31) {
FuzzerInjectionPoint(18);
    return Uint8Array;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
Object.defineProperty(v9, "b", { configurable: true, enumerable: true, get: f10, set: f28 });
FuzzerInjectionPoint(21);
f10();
FuzzerInjectionPoint(22);
f10();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(24);
f10();