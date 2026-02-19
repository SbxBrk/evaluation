
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(3);
    let v6 = -4294967296;
FuzzerInjectionPoint(4);
    v6++;
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        const v9 = v5[v8];
FuzzerInjectionPoint(7);
        const v10 = v9 * v9;
FuzzerInjectionPoint(8);
        let v11 = v10 & v10;
FuzzerInjectionPoint(9);
        const v12 = --v11;
FuzzerInjectionPoint(10);
        const t8 = 255;
FuzzerInjectionPoint(11);
        t8.length = 0;
FuzzerInjectionPoint(12);
        v6 &= v12;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v14 = f1(255, 255, f1);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1(255, 255, v14));
FuzzerInjectionPoint(18);
f1(v14, v14, 255);
FuzzerInjectionPoint(19);