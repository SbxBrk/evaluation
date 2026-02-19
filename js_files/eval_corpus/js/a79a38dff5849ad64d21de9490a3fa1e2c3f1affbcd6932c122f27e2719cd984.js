
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = [-1000000.0,0.014234501761067442,111.85240990318448,NaN,1000.0,0.8015664788631287,3.0,1.0,-3.8206199326475705];
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f5(a6) {
FuzzerInjectionPoint(7);
        const v7 = f3 != v2;
FuzzerInjectionPoint(8);
        const v10 = new SharedArrayBuffer(862);
FuzzerInjectionPoint(9);
        const v12 = new DataView(v10);
FuzzerInjectionPoint(10);
        v12.getUint8(v7);
FuzzerInjectionPoint(11);
        return v12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f5(a1);
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v15 = f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v15);
FuzzerInjectionPoint(20);