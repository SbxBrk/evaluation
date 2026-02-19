
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -6.919823926921702;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v4 = v0++;
FuzzerInjectionPoint(4);
    const v7 = (v4 >>> v4) / -a3;
FuzzerInjectionPoint(5);
    const v8 = {};
FuzzerInjectionPoint(6);
    try { v8(a3, v7); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v12.find(f1);
FuzzerInjectionPoint(10);