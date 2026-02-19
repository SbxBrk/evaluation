
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2 + a2;
FuzzerInjectionPoint(5);
    a2 ?? a2;
FuzzerInjectionPoint(6);
    const v6 = a3 ?? a3;
FuzzerInjectionPoint(7);
    -v6;
FuzzerInjectionPoint(8);
    const v9 = -(v6 ?? v6);
FuzzerInjectionPoint(9);
    v9 / v9;
FuzzerInjectionPoint(10);
    const v11 = { [a2]: a2, b: C0 };
FuzzerInjectionPoint(11);
    v11[0] = v11;
FuzzerInjectionPoint(12);
    const v12 = v11[0];
FuzzerInjectionPoint(13);
    try { v12(); } catch (e) {}
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(16);
v16.find(f1);