
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a3++;
FuzzerInjectionPoint(3);
    const v5 = a3 / -272222.4912966478;
FuzzerInjectionPoint(4);
    const v6 = {};
FuzzerInjectionPoint(5);
    let v7;
FuzzerInjectionPoint(6);
    try { v7 = v6(a3, v5); } catch (e) {}
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v10.find(f1);
FuzzerInjectionPoint(11);