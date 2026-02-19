
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(4);
FuzzerInjectionPoint(2);
new Float64Array(56);
FuzzerInjectionPoint(3);
const v8 = new Int32Array(64);
FuzzerInjectionPoint(4);
new Set();
FuzzerInjectionPoint(5);
new Int16Array();
FuzzerInjectionPoint(6);
const v16 = new Int16Array(10);
FuzzerInjectionPoint(7);
const v19 = new Int8Array(1293);
FuzzerInjectionPoint(8);
const v22 = new Uint32Array(5);
FuzzerInjectionPoint(9);
new Int32Array(10);
FuzzerInjectionPoint(10);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(11);
    let {"a":v28,"c":v29,"length":v30,} = v22;
FuzzerInjectionPoint(12);
    const v31 = v29?.[3806808852];
FuzzerInjectionPoint(13);
    const v35 = 0 < 3;
FuzzerInjectionPoint(14);
    v16.byteOffset = 5;
FuzzerInjectionPoint(15);
    v16.valueOf = 10;
FuzzerInjectionPoint(16);
    try {
FuzzerInjectionPoint(17);
        v2[1] = v30;
FuzzerInjectionPoint(18);
        v16.byteOffset %= -1000000000000.0;
FuzzerInjectionPoint(19);
        const v36 = 1293 && v35;
FuzzerInjectionPoint(20);
        let v37;
FuzzerInjectionPoint(21);
        try { v37 = v31(0, v36, Float64Array, Int32Array, v36); } catch (e) {}
FuzzerInjectionPoint(22);
        v8.f = v37;
FuzzerInjectionPoint(23);
        v19.join("undefined");
FuzzerInjectionPoint(24);
    } catch(e40) {
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);