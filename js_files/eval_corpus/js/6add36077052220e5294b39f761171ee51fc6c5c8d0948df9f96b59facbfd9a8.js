
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Float64Array(a1, a1, a1);
FuzzerInjectionPoint(3);
    function f6() {
FuzzerInjectionPoint(4);
        return f0;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    const v9 = new Int32Array(v7);
FuzzerInjectionPoint(8);
    return f6(v5.length, ...v7, ...v9);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f0();
FuzzerInjectionPoint(11);
f0(v12, v12, v12);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);