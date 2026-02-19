
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    ArrayBuffer.prototype = ArrayBuffer;
FuzzerInjectionPoint(3);
    class C4 extends ArrayBuffer {

        static f = 2298;

        [f2] = ArrayBuffer;

        static #g;

    }
FuzzerInjectionPoint(8);
    new C4();
FuzzerInjectionPoint(9);
    new C4();
FuzzerInjectionPoint(10);
    new C4();
FuzzerInjectionPoint(11);
    const v9 = { maxByteLength: 16 };
FuzzerInjectionPoint(12);
    try { v9.propertyIsEnumerable(v9); } catch (e) {}

    const v12 = new ArrayBuffer(7, v9);

    try { v12.transfer(); } catch (e) {}
FuzzerInjectionPoint(15);
    new Uint8Array(v12);

    return 16;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
Int8Array.valueOf = f2;
FuzzerInjectionPoint(19);
const v16 = new Int8Array(2298);
FuzzerInjectionPoint(20);
const v19 = new Float64Array(121);
FuzzerInjectionPoint(21);
for (const v20 in v16) {
FuzzerInjectionPoint(22);
    for (let v21 = 0; v21 < 32; v21++) {

        v19["p" + v21] = v21;

    }
FuzzerInjectionPoint(25);
}

const v25 = {};