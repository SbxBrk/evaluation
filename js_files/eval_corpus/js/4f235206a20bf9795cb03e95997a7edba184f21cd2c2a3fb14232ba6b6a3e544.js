
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = ~C4;
FuzzerInjectionPoint(7);
    const v8 = -17327 & v7;
FuzzerInjectionPoint(8);
    let v9 = v8 / v8;
FuzzerInjectionPoint(9);
    v9--;
FuzzerInjectionPoint(10);
    return v7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0, v11, f0);