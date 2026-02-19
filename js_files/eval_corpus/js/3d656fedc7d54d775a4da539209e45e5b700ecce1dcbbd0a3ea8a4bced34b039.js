
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(SharedArrayBuffer);
FuzzerInjectionPoint(2);
const v4 = new DataView(v2);
FuzzerInjectionPoint(3);
const v5 = new BigInt64Array();
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    let v8 = 0;
FuzzerInjectionPoint(6);
    while (v8 < 3) {
FuzzerInjectionPoint(7);
        try { v4.setInt16(v5, v8); } catch (e) {}
FuzzerInjectionPoint(8);
        const v13 = ("55855").repeat();
FuzzerInjectionPoint(9);
        v13.slice(v13);
FuzzerInjectionPoint(10);
        v8++;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6(SharedArrayBuffer);
FuzzerInjectionPoint(15);
f6(DataView);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(SharedArrayBuffer);
FuzzerInjectionPoint(18);