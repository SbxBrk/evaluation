
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
const v1 = v0 + v0;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(6);
    v1 + v1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(9);
v10.find(f2);
FuzzerInjectionPoint(10);