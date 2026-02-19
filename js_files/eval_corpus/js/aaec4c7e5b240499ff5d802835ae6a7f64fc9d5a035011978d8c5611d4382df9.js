
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    let v3 = -a2;
FuzzerInjectionPoint(3);
    v3--;
FuzzerInjectionPoint(4);
    const v5 = v3 / v3;
FuzzerInjectionPoint(5);
    v5 + v5;
FuzzerInjectionPoint(6);
    const v7 = {};
FuzzerInjectionPoint(7);
    let v8;
FuzzerInjectionPoint(8);
    try { v8 = v7(a2, v5, v3); } catch (e) {}
FuzzerInjectionPoint(9);
    v8 ?? v8;
FuzzerInjectionPoint(10);
    const v10 = v8 ?? v8;
FuzzerInjectionPoint(11);
    return v10 ?? v10;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v14 = new Uint8Array(255);
FuzzerInjectionPoint(14);
v14.find(f0);
FuzzerInjectionPoint(15);