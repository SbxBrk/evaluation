
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Float64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [536870912,4];
FuzzerInjectionPoint(4);
    new Uint8Array(512);
FuzzerInjectionPoint(5);
    const v7 = v3.keys();
FuzzerInjectionPoint(6);
    try { v7.map(v1); } catch (e) {}
FuzzerInjectionPoint(7);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(8);
            0 >>> 0;
FuzzerInjectionPoint(9);
            return [0, 10];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            i13 + i13;
FuzzerInjectionPoint(13);
            const v15 = i12 && i12;
FuzzerInjectionPoint(14);
            let v16 = v15 || v15;
FuzzerInjectionPoint(15);
            v16--;
FuzzerInjectionPoint(16);
            i12 && i12;
FuzzerInjectionPoint(17);
            return i12;
FuzzerInjectionPoint(18);
        })();

        ) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v23 = v3[7];
FuzzerInjectionPoint(22);
    v23 ?? v23;
FuzzerInjectionPoint(23);
    const v25 = v23 ?? v23;
FuzzerInjectionPoint(24);
    v25 ?? v25;
FuzzerInjectionPoint(25);
    const v27 = v25 ?? v25;
FuzzerInjectionPoint(26);
    v27 ?? v27;
FuzzerInjectionPoint(27);
    v27 ?? v27;
FuzzerInjectionPoint(28);
    const v30 = v23 ?? v23;
FuzzerInjectionPoint(29);
    v30 ?? v30;
FuzzerInjectionPoint(30);
    const v32 = v30 << v30;
FuzzerInjectionPoint(31);
    const v33 = v32 / v32;
FuzzerInjectionPoint(32);
    const v34 = v33 >>> v33;
FuzzerInjectionPoint(33);
    v34 + v34;
FuzzerInjectionPoint(34);
    return v32 + v32;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f2();
FuzzerInjectionPoint(37);
f2();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(39);
f2();