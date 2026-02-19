
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -1000000000.0;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = v1--;
FuzzerInjectionPoint(4);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    let v7 = -v1;
FuzzerInjectionPoint(7);
    v7--;
FuzzerInjectionPoint(8);
    const v9 = v7 / v5;
FuzzerInjectionPoint(9);
    const v10 = {};
FuzzerInjectionPoint(10);
    let v11;
FuzzerInjectionPoint(11);
    try { v11 = v10(a4, v9); } catch (e) {}
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(15);
v13.find(f2);
FuzzerInjectionPoint(16);