
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    ([4,-61572,9,1957989437,1073741824,128,-2])[3318];
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        v4 >>> v4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v7 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(7);
    v7[1] = v7;
FuzzerInjectionPoint(8);
    return v7[2];
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);