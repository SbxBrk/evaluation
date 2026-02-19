
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Map();
FuzzerInjectionPoint(2);
new Int32Array(4096);
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(2547);
FuzzerInjectionPoint(4);
new Uint16Array(255);
FuzzerInjectionPoint(5);
const v13 = new Int16Array();
FuzzerInjectionPoint(6);
const v16 = new Int16Array(10);
FuzzerInjectionPoint(7);
const v19 = new Int8Array(1293);
FuzzerInjectionPoint(8);
function f20(a21, a22) {
FuzzerInjectionPoint(9);
    return { e: Int8Array, c: v13 };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f20(1293, Uint16Array);
FuzzerInjectionPoint(12);
f20(4096, v13);
FuzzerInjectionPoint(13);
f20(2547, v7);
FuzzerInjectionPoint(14);
new Uint32Array(5);
FuzzerInjectionPoint(15);
new Int32Array(10);
FuzzerInjectionPoint(16);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(17);
    0 < 3;
FuzzerInjectionPoint(18);
    v16.byteOffset = 5;
FuzzerInjectionPoint(19);
    v16.valueOf = 10;
FuzzerInjectionPoint(20);
    try {
FuzzerInjectionPoint(21);
        v19.join("undefined");
FuzzerInjectionPoint(22);
    } catch(e38) {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);