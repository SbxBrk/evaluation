
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = v2.keys();
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        v4 >> v4;
FuzzerInjectionPoint(6);
        const v6 = [v2];
FuzzerInjectionPoint(7);
        v3[0];
FuzzerInjectionPoint(8);
        v6[0];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(11);
    v11[0] = 1024;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);