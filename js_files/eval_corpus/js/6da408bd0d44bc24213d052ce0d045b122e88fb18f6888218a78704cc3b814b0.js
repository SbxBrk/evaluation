
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v6 = 0; v6 < 10; v6++) {
FuzzerInjectionPoint(2);
    const v10 = new Int16Array();
FuzzerInjectionPoint(3);
    for (const v11 in v10) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v12 = new Float32Array(8);
FuzzerInjectionPoint(7);
Int32Array == 4096;
FuzzerInjectionPoint(8);
for (let v18 = 0; v18 < 10; v18++) {
FuzzerInjectionPoint(9);
    const v19 = {};
FuzzerInjectionPoint(10);
    const v20 = {};
FuzzerInjectionPoint(11);
    v20.e = v20;
FuzzerInjectionPoint(12);
    const v21 = {};
FuzzerInjectionPoint(13);
    v21.e = v21;
FuzzerInjectionPoint(14);
    v21.c = v18;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try { (4096).forEach(62, v12); } catch (e) {}
FuzzerInjectionPoint(17);
new WeakSet();
FuzzerInjectionPoint(18);