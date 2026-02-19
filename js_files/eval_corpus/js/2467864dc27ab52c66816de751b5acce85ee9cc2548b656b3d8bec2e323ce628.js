
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v6 = new Uint8ClampedArray(v4, a1, v4);
FuzzerInjectionPoint(4);
        const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
        const v8 = v7 >>> v7;
FuzzerInjectionPoint(6);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
            v9++;
FuzzerInjectionPoint(8);
            v6[v8] = v9;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v12 = f0(v11, f0, v11);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v11, v12, v12);
FuzzerInjectionPoint(17);