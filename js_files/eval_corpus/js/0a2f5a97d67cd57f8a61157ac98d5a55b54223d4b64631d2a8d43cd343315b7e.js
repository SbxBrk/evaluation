
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a1 | a1;
FuzzerInjectionPoint(3);
    a1 ?? a1;
FuzzerInjectionPoint(4);
    const v6 = -(a2 | a2);
FuzzerInjectionPoint(5);
    -v6;
FuzzerInjectionPoint(6);
    const v8 = { [a1]: a1 };
FuzzerInjectionPoint(7);
    try { v8(v6); } catch (e) {}
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v12.find(f0);
FuzzerInjectionPoint(11);