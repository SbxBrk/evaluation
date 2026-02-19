
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a2--;
FuzzerInjectionPoint(3);
    a2 % a2;
FuzzerInjectionPoint(4);
    const v5 = -a2;
FuzzerInjectionPoint(5);
    v5 | v5;
FuzzerInjectionPoint(6);
    const v7 = { [a1]: a1 };
FuzzerInjectionPoint(7);
    v7[0] = v7;
FuzzerInjectionPoint(8);
    const v8 = v7[0];
FuzzerInjectionPoint(9);
    try { v8(); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = new Uint8Array(255);
FuzzerInjectionPoint(12);
v12.find(f0);
FuzzerInjectionPoint(13);