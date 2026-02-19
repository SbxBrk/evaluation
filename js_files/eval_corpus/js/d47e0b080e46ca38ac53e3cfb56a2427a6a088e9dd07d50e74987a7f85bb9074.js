
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6, a7) {
FuzzerInjectionPoint(3);
        a7 >>> a7;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = new f5();
FuzzerInjectionPoint(6);
    let v10;
FuzzerInjectionPoint(7);
    try { v10 = v9.constructor(v9, -14335n); } catch (e) {}
FuzzerInjectionPoint(8);
    return v10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v12 = f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v11, v11, v12);
FuzzerInjectionPoint(14);