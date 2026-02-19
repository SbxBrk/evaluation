
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        const v8 = v7++;
FuzzerInjectionPoint(7);
        function f9(a10, a11, a12) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        Array(Uint32Array, v8, v7);
FuzzerInjectionPoint(10);
        [/(aT)/mudgiy];
FuzzerInjectionPoint(11);
        const v19 = { arguments: F0, type: "function" };
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return F0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);