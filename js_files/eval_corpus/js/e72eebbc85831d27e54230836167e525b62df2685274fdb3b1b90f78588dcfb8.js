
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function* f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    for (let i9 = 0, i10 = 10;

        i9;

        (() => {
FuzzerInjectionPoint(8);
            try { F0.setUTCHours(a5, i9, F0, false, a6); } catch (e) {}
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(false, f3(), f3);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();