
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = -163530867;
FuzzerInjectionPoint(3);
    const v3 = v2++;
FuzzerInjectionPoint(4);
    v3 >>> v3;
FuzzerInjectionPoint(5);
    const v6 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(6);
    const v7 = v6.length;
FuzzerInjectionPoint(7);
    v7 >> v7;
FuzzerInjectionPoint(8);
    v6[2];
FuzzerInjectionPoint(9);
    const v11 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(10);
    v11[0] = v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);