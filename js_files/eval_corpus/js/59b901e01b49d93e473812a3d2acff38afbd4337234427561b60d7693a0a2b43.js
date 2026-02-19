
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer();
FuzzerInjectionPoint(2);
const v4 = new DataView(v2);
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array(v4);
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    let v8 = 0;
FuzzerInjectionPoint(6);
    while (v8 < 3) {
FuzzerInjectionPoint(7);
        try { v4.setInt16(v5, v8); } catch (e) {}
FuzzerInjectionPoint(8);
        v8++;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return SharedArrayBuffer;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);
f6(f6);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
f6(SharedArrayBuffer);
FuzzerInjectionPoint(16);