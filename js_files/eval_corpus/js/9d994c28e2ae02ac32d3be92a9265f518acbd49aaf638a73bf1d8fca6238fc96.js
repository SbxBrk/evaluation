
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(128, { maxByteLength: 2992168193 });
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v4.transfer();
FuzzerInjectionPoint(5);
    } catch(e9) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return 128;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f5(f5, v4);
FuzzerInjectionPoint(10);
f5();