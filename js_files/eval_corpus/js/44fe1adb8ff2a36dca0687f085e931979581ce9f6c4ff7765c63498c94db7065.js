
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v9;
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
const t0 = "slice";
FuzzerInjectionPoint(7);
v9 = t0();
FuzzerInjectionPoint(8);
} catch (e) {}
FuzzerInjectionPoint(9);
for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(10);
    const v14 = new Int16Array(2891);
FuzzerInjectionPoint(11);
    for (const v15 in v14) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v16 = 128 < F1;
FuzzerInjectionPoint(14);
    const v17 = v16 ? 128 : v9;
FuzzerInjectionPoint(15);
    try { v17.o(10, v17, v17, v16); } catch (e) {}
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);