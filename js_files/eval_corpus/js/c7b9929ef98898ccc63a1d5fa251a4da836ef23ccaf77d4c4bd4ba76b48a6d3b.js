
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Date];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    v5[0];
FuzzerInjectionPoint(5);
    v1[0] = v5;
FuzzerInjectionPoint(6);
    const v7 = v5[0];
FuzzerInjectionPoint(7);
    let v8;
FuzzerInjectionPoint(8);
    try { v8 = v7(); } catch (e) {}
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(12);
v11.find(f2);
FuzzerInjectionPoint(13);