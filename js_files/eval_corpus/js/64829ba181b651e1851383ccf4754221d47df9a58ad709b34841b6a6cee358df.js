
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v6 = ([4,-61572,9,1957989437,1073741824,128,-2])[1073741824];
FuzzerInjectionPoint(4);
    const v7 = v6 >>> v6;
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        v3[v7] = v7;
FuzzerInjectionPoint(7);
        function f9() {
FuzzerInjectionPoint(8);
            return v3;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return 1073741824;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
f4();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);