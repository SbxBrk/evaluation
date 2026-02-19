
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Int32Array(319);
FuzzerInjectionPoint(2);
const v8 = new BigInt64Array(9);

v5.c = 2.220446049250313e-16;
FuzzerInjectionPoint(4);
f = v5;

try { v5(); } catch (e) {}
FuzzerInjectionPoint(6);
for (const v15 in v8) {
FuzzerInjectionPoint(7);
    Float32Array.byteLength = 9;

    try { Float32Array.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(9);
}

gc();

function f19(a20, a21) {
FuzzerInjectionPoint(12);
    return { [Int32Array]: a21, 3: -1502161657, 6: 9 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f19(2.220446049250313e-16, -1502161657);

function f25() {
FuzzerInjectionPoint(16);
    const v32 = {

        toString(a27, a28) {
FuzzerInjectionPoint(18);
            return a27;
FuzzerInjectionPoint(19);
        },

        ...f25,

        get a() {
FuzzerInjectionPoint(22);
            return this;
FuzzerInjectionPoint(23);
        },

        set a(a31) {
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    return v32;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f25();
FuzzerInjectionPoint(30);
new f25(f25, Float32Array, -4294967297, -8.207909746136899, 319, 256);

for (let v36 = 0; v36 < 32; v36++) {
FuzzerInjectionPoint(32);
    v5["p" + v36] = v36;
FuzzerInjectionPoint(33);
}