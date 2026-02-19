
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        for (const v5 of /a(?!bbb|bb)c*/vgiy) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    } catch(e6) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = new F0(F0, F0);
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    d8.getExtrasBindingObject(F0, v7, v7, d8);
FuzzerInjectionPoint(12);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(13);
        return f11;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let v15 = 0;
FuzzerInjectionPoint(16);
    while ((() => {
FuzzerInjectionPoint(17);
            function f16() {
FuzzerInjectionPoint(18);
                return f16;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            return v15;
FuzzerInjectionPoint(21);
        })()) {
FuzzerInjectionPoint(22);
        v15++;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f8;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const t25 = f8();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(t25());
FuzzerInjectionPoint(28);
f8();
FuzzerInjectionPoint(29);