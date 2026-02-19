
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v5 = -4294967296;
FuzzerInjectionPoint(3);
    v5++;
FuzzerInjectionPoint(4);
    const v7 = `source${v5}isExtensible${eval}number`;
FuzzerInjectionPoint(5);
    try { v7.codePointAt(f0); } catch (e) {}
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        return a2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    eval();
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0();
FuzzerInjectionPoint(13);
const v12 = f0(f0, v11, f0);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(15);
v12(f0, v11, v11);
FuzzerInjectionPoint(16);