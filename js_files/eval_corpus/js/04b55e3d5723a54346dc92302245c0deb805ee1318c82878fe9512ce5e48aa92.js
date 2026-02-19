
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        const v6 = v4 != v5;
FuzzerInjectionPoint(5);
        const v7 = v6 & v6;
FuzzerInjectionPoint(6);
        const t5 = {};
FuzzerInjectionPoint(7);
        t5.a = v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v10 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(f0, v10, f0);
FuzzerInjectionPoint(15);