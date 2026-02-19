
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [268435440n];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(4);
    const v10 = new Float32Array(v9);
FuzzerInjectionPoint(5);
    v10.set(v2);
FuzzerInjectionPoint(6);
    return SharedArrayBuffer;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f3(f3); } catch (e) {}
FuzzerInjectionPoint(9);