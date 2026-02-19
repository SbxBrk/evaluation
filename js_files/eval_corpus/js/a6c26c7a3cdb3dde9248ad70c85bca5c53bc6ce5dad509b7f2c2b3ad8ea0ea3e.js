
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function f5(a6, a7) {
FuzzerInjectionPoint(5);
        return a2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = f5.constructor;
FuzzerInjectionPoint(8);
    const v9 = t6();
FuzzerInjectionPoint(9);
    const v12 = Int32Array ^ Int32Array;
FuzzerInjectionPoint(10);
    const v13 = Math.sign(v12);
FuzzerInjectionPoint(11);
    let v14 = v13 - v13;
FuzzerInjectionPoint(12);
    const v15 = v14++;
FuzzerInjectionPoint(13);
    v14 * v12;
FuzzerInjectionPoint(14);
    const v17 = v9.valueOf();
FuzzerInjectionPoint(15);
    v17(v17, v15);
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v19 = f0();
FuzzerInjectionPoint(19);
f0(v19, v19, f0);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);