
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int8Array(4096);
FuzzerInjectionPoint(2);
for (const v5 in v4) {
FuzzerInjectionPoint(3);
    const v6 = v5.lastIndexOf();
FuzzerInjectionPoint(4);
    const v7 = [];
FuzzerInjectionPoint(5);
    const v8 = [];
FuzzerInjectionPoint(6);
    let v9;
FuzzerInjectionPoint(7);
    try { v9 = v8.unshift(); } catch (e) {}
FuzzerInjectionPoint(8);
    v6 !== v9;
FuzzerInjectionPoint(9);
    const v11 = [v7];
FuzzerInjectionPoint(10);
    let v12;
FuzzerInjectionPoint(11);
    try { v12 = v11.lastIndexOf(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(12);
    v12 + v12;
FuzzerInjectionPoint(13);
    const v14 = Uint8ClampedArray--;
FuzzerInjectionPoint(14);
    v14 - v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);