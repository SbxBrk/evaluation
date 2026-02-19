
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Date();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    let v7 = 10;
FuzzerInjectionPoint(4);
    v7--;
FuzzerInjectionPoint(5);
    const v10 = -(v7 / v7);
FuzzerInjectionPoint(6);
    function f11(a12, a13, a14, a15) {
FuzzerInjectionPoint(7);
        const v16 = v2 + v10;
FuzzerInjectionPoint(8);
        v2[v7] = -65535;
FuzzerInjectionPoint(9);
        for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return v16;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f11();
FuzzerInjectionPoint(14);
    return v7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(v2, v2, v2);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);