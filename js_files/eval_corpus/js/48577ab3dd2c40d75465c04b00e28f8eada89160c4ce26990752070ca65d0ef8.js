
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a3.prototype;
FuzzerInjectionPoint(3);
    try { v4.clear(); } catch (e) {}
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f1(f1, Map);
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    const v9 = v8.keys();
FuzzerInjectionPoint(9);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(10);
        const v11 = {};
FuzzerInjectionPoint(11);
        const v12 = v10 >> v10;
FuzzerInjectionPoint(12);
        v12 | v12;
FuzzerInjectionPoint(13);
        const v14 = [v8];
FuzzerInjectionPoint(14);
        const v15 = v9[0];
FuzzerInjectionPoint(15);
        WeakMap.name;
FuzzerInjectionPoint(16);
        const v20 = new Uint32Array(3127);
FuzzerInjectionPoint(17);
        try {
FuzzerInjectionPoint(18);
            new WeakMap(v20);
FuzzerInjectionPoint(19);
        } catch(e22) {
FuzzerInjectionPoint(20);
            const v23 = e22?.constructor;
FuzzerInjectionPoint(21);
            try { new v23(); } catch (e) {}
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        const v27 = { maxByteLength: 1024 };
FuzzerInjectionPoint(24);
        1024 >>> 1024;
FuzzerInjectionPoint(25);
        new ArrayBuffer(1024, v27);
FuzzerInjectionPoint(26);
        v15 ?? v15;
FuzzerInjectionPoint(27);
        const v32 = v14[0];
FuzzerInjectionPoint(28);
        try { v32.reduce(); } catch (e) {}
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    let v34 = 1;
FuzzerInjectionPoint(31);
    v34++;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f7();
FuzzerInjectionPoint(34);
f7();
FuzzerInjectionPoint(35);