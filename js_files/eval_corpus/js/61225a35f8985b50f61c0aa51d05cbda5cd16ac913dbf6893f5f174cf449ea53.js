
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(9, 9, 9);
FuzzerInjectionPoint(2);
const v5 = new Int32Array(512);
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    for (const v7 of v5) {
FuzzerInjectionPoint(5);
        let v8 = 0;
FuzzerInjectionPoint(6);
        while (v8 < 2) {
FuzzerInjectionPoint(7);
            v2.toString = f6;
FuzzerInjectionPoint(8);
            v8++;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return Uint8Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);