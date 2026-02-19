
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(64);
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    const v8 = v7.indexOf(v2);
FuzzerInjectionPoint(5);
    const v9 = v8 - v8;
FuzzerInjectionPoint(6);
    const v10 = v7.lastIndexOf(v9, v9);
FuzzerInjectionPoint(7);
    v10 !== v10;
FuzzerInjectionPoint(8);
    for (const v12 in v2) {
FuzzerInjectionPoint(9);
        v12[0];
FuzzerInjectionPoint(10);
        const v15 = [Reflect,16,569];
FuzzerInjectionPoint(11);
        v15[1];
FuzzerInjectionPoint(12);
        const v17 = Reflect.construct(Float32Array, v15, Float32Array);
FuzzerInjectionPoint(13);
        const v18 = v17.entries(v17);
FuzzerInjectionPoint(14);
        try { v18.reduce(v12); } catch (e) {}
FuzzerInjectionPoint(15);
        v17.indexOf(Float32Array);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(18);
        const v22 = v21 >> v21;
FuzzerInjectionPoint(19);
        v22 + v22;
FuzzerInjectionPoint(20);
        const v24 = v7 ^ v7;
FuzzerInjectionPoint(21);
        v24 + v24;
FuzzerInjectionPoint(22);
        let v26 = v24 - v24;
FuzzerInjectionPoint(23);
        v26 * v26;
FuzzerInjectionPoint(24);
        v26--;
FuzzerInjectionPoint(25);
        const v29 = v7 || v7;
FuzzerInjectionPoint(26);
        try { v29.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return f6;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const t29 = f6();
FuzzerInjectionPoint(31);
t29();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(33);
f6();
FuzzerInjectionPoint(34);