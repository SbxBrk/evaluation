
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    return /[3(?<a>)?]/udy;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Uint8ClampedArray[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    const v13 = {

        p(a10, a11) {
FuzzerInjectionPoint(11);
            const v12 = a11 <= a11;
FuzzerInjectionPoint(12);
            Uint8ClampedArray[a11] = a11;
FuzzerInjectionPoint(13);
            return v12;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    try { v13.p(F0, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(17);
    v13["p"]("p", "p");
FuzzerInjectionPoint(18);
    return f8;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v17 = f8();
FuzzerInjectionPoint(21);
f8();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(v17);
FuzzerInjectionPoint(23);
v17();