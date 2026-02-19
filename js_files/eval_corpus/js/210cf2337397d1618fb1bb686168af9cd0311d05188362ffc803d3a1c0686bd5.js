
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
const v5 = new Int16Array(10);
FuzzerInjectionPoint(3);
const v8 = new Int8Array(1293);
FuzzerInjectionPoint(4);
new Uint32Array(5);
FuzzerInjectionPoint(5);
new Int32Array(10);
FuzzerInjectionPoint(6);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(7);
    0 < 3;
FuzzerInjectionPoint(8);
    v5.byteOffset = 5;
FuzzerInjectionPoint(9);
    v5.valueOf = 10;
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        v8.join("undefined");
FuzzerInjectionPoint(12);
    } catch(e20) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);