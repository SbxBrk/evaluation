
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = /(ab)\1/dv;
FuzzerInjectionPoint(3);
    class C7 {

    }
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        return C7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v9;
FuzzerInjectionPoint(9);
    try { v9 = new undefined(v4, undefined, 1622, ...undefined); } catch (e) {}
FuzzerInjectionPoint(10);
    return v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0(v10, f0, v10);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();