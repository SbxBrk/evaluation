
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    let v5 = WebAssembly.JSTag;
FuzzerInjectionPoint(5);
    eval();
FuzzerInjectionPoint(6);
    const v10 = new BigUint64Array(1);
FuzzerInjectionPoint(7);
    v10[0] = v10;
FuzzerInjectionPoint(8);
    let v11 = -929215099;
FuzzerInjectionPoint(9);
    function f12() {
FuzzerInjectionPoint(10);
        v11--;
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return eval;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);