
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = Array(a3);
FuzzerInjectionPoint(4);
    v6[58] = a3;
FuzzerInjectionPoint(5);
    const v11 = new ArrayBuffer(1671, { maxByteLength: 1671 });
FuzzerInjectionPoint(6);
    const v13 = new Uint8Array(v11);
FuzzerInjectionPoint(7);
    v13.set(v6);
FuzzerInjectionPoint(8);
    return 5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v1.constructor = f2;
FuzzerInjectionPoint(11);
const t10 = v1.constructor;
FuzzerInjectionPoint(12);
t10(5);
FuzzerInjectionPoint(13);