
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v5[1073741824] = 1073741824;
FuzzerInjectionPoint(5);
    const v6 = v5[1073741824];
FuzzerInjectionPoint(6);
    const v7 = v6 / v6;
FuzzerInjectionPoint(7);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
        v3[v7] = v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);