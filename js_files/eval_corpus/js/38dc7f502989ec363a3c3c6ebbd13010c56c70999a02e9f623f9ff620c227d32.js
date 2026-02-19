
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(3);
    let v5 = -128;
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
        let v7 = v4[v6];
FuzzerInjectionPoint(6);
        v7++;
FuzzerInjectionPoint(7);
        v5 &= --v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0(f0, f0, f0);
FuzzerInjectionPoint(12);
const v11 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(14);
f0(f0, v11, f0);
FuzzerInjectionPoint(15);