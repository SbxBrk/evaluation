
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10000,-14];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v9 = {

        toString(a6, a7, a8) {
FuzzerInjectionPoint(5);
            return v0;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f1(v0, v0, f1);
FuzzerInjectionPoint(11);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(12);
    try { a12.copyWithin(a14, a13); } catch (e) {}
FuzzerInjectionPoint(13);
    const v17 = (`-131369377${a13}13634`).toLocaleUpperCase;
FuzzerInjectionPoint(14);
    try { v17.apply(a12); } catch (e) {}
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f11(v10);
FuzzerInjectionPoint(18);
f11();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(20);
f11(f11);