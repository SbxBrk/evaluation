
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    a7 >>> a7;
FuzzerInjectionPoint(6);
    function f11() {
FuzzerInjectionPoint(7);
        const v13 = {

            get g() {
FuzzerInjectionPoint(9);
                return f11;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return v13;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    a7-- >>> a9;
FuzzerInjectionPoint(15);
    const v18 = new Float64Array(3384);
FuzzerInjectionPoint(16);
    v18[88] = v18;
FuzzerInjectionPoint(17);
    return v18;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);
f6(F0);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(22);
f6();