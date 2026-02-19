
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a3++;
FuzzerInjectionPoint(3);
    a = -272222.4912966478;
FuzzerInjectionPoint(4);
    new ArrayBuffer();
FuzzerInjectionPoint(5);
    const v8 = a3 / a3;
FuzzerInjectionPoint(6);
    const v9 = {};
FuzzerInjectionPoint(7);
    try { v9(a3, v8); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v13.find(f1);
FuzzerInjectionPoint(11);