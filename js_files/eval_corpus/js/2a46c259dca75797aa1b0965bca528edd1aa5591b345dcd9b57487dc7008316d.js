
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a1 | a1;
FuzzerInjectionPoint(3);
    a2--;
FuzzerInjectionPoint(4);
    let v5 = -a2;
FuzzerInjectionPoint(5);
    v5--;
FuzzerInjectionPoint(6);
    const v7 = v5 / v5;
FuzzerInjectionPoint(7);
    v7 + v7;
FuzzerInjectionPoint(8);
    const v9 = {};
FuzzerInjectionPoint(9);
    v9.g = v9;
FuzzerInjectionPoint(10);
    let v10;
FuzzerInjectionPoint(11);
    try { v10 = v9(a2, v7, v5); } catch (e) {}
FuzzerInjectionPoint(12);
    v10 ?? v10;
FuzzerInjectionPoint(13);
    v10 ?? v10;
FuzzerInjectionPoint(14);
    const v13 = v10 ?? v10;
FuzzerInjectionPoint(15);
    v13 ?? v13;
FuzzerInjectionPoint(16);
    return a1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v17 = new Uint8Array(255);
FuzzerInjectionPoint(19);
v17.find(f0);
FuzzerInjectionPoint(20);