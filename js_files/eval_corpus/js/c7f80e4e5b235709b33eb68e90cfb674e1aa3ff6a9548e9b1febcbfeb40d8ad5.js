
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = undefined;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v3.keys();
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        v5 >>> v5;
FuzzerInjectionPoint(7);
        const v7 = v3[v5];
FuzzerInjectionPoint(8);
        const v8 = v1--;
FuzzerInjectionPoint(9);
        v8 - v8;
FuzzerInjectionPoint(10);
        -v7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v13 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(13);
    v13[0] = v13;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);