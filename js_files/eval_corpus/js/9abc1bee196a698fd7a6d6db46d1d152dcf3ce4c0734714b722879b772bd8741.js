
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        const v6 = v4[v5];
FuzzerInjectionPoint(5);
        const v7 = v6 * v6;
FuzzerInjectionPoint(6);
        let v8 = v7 & v7;
FuzzerInjectionPoint(7);
        const v9 = --v8;
FuzzerInjectionPoint(8);
        v9 & v9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0();
FuzzerInjectionPoint(13);
const v12 = f0(v11, f0, v11);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(15);
f0(v12, f0, v11);
FuzzerInjectionPoint(16);