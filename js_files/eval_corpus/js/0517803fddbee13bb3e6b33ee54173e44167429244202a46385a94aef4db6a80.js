
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a1--;
FuzzerInjectionPoint(3);
    a2 % a2;
FuzzerInjectionPoint(4);
    const v5 = -a2;
FuzzerInjectionPoint(5);
    v5 | v5;
FuzzerInjectionPoint(6);
    const v7 = { [a1]: a1 };
FuzzerInjectionPoint(7);
    v7[0];
FuzzerInjectionPoint(8);
    v7[0] = v7;
FuzzerInjectionPoint(9);
    const v9 = v7[0];
FuzzerInjectionPoint(10);
    try { v9(); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(13);
v13.find(f0);
FuzzerInjectionPoint(14);