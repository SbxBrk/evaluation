
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(1855);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v4[0] = v2;
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        const v6 = v4[0];
FuzzerInjectionPoint(7);
        v6[818];
FuzzerInjectionPoint(8);
        const v8 = {};
FuzzerInjectionPoint(9);
        v6[0] = v6;
FuzzerInjectionPoint(10);
        v4[0][6];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f3;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3());
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);