
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1000000000.0;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = v0--;
FuzzerInjectionPoint(4);
    let v5 = -v0;
FuzzerInjectionPoint(5);
    v5--;
FuzzerInjectionPoint(6);
    const v7 = v5 / v4;
FuzzerInjectionPoint(7);
    const v8 = {};
FuzzerInjectionPoint(8);
    try { v8(a3, v7); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v12.find(f1);
FuzzerInjectionPoint(12);