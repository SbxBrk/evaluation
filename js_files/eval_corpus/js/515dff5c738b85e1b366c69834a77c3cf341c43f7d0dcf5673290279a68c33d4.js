
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    const v5 = v4 >>> v4;
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        v6++;
FuzzerInjectionPoint(7);
        v2[v5] = v6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);