
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1024,127,2];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = a3 ?? a3;
FuzzerInjectionPoint(4);
    const v7 = a4 ?? a4;
FuzzerInjectionPoint(5);
    let v8;
FuzzerInjectionPoint(6);
    try { v8 = v0(v6); } catch (e) {}
FuzzerInjectionPoint(7);
    v8 ?? v8;
FuzzerInjectionPoint(8);
    const v10 = v7 ?? v7;
FuzzerInjectionPoint(9);
    const v11 = v10 ?? v10;
FuzzerInjectionPoint(10);
    v11 ?? v11;
FuzzerInjectionPoint(11);
    const v13 = a3 ?? a3;
FuzzerInjectionPoint(12);
    const v14 = v13 ?? v13;
FuzzerInjectionPoint(13);
    const v15 = v14 ?? v14;
FuzzerInjectionPoint(14);
    const v16 = v15 ?? v15;
FuzzerInjectionPoint(15);
    const v17 = v16 ?? v16;
FuzzerInjectionPoint(16);
    let v18;
FuzzerInjectionPoint(17);
    try { v18 = v17(); } catch (e) {}
FuzzerInjectionPoint(18);
    v18 ?? v18;
FuzzerInjectionPoint(19);
    const v20 = a5 ?? a5;
FuzzerInjectionPoint(20);
    const v21 = v20 ?? v20;
FuzzerInjectionPoint(21);
    const v22 = v21?.h;
FuzzerInjectionPoint(22);
    try { v22(Uint8Array, v21); } catch (e) {}
FuzzerInjectionPoint(23);
    const v24 = v20 ?? v20;
FuzzerInjectionPoint(24);
    const v25 = v24 ?? v24;
FuzzerInjectionPoint(25);
    v25 ?? v25;
FuzzerInjectionPoint(26);
    const v27 = v20 ?? v25;
FuzzerInjectionPoint(27);
    const v28 = a3 ?? a3;
FuzzerInjectionPoint(28);
    const v29 = v28 ?? v28;
FuzzerInjectionPoint(29);
    const v30 = v29 ?? v29;
FuzzerInjectionPoint(30);
    v30 ?? v30;
FuzzerInjectionPoint(31);
    const v32 = v29?.e;
FuzzerInjectionPoint(32);
    v32 ?? v32;
FuzzerInjectionPoint(33);
    let v34 = -2.0;
FuzzerInjectionPoint(34);
    function f35(a36, a37, a38, a39) {
FuzzerInjectionPoint(35);
        return Uint8Array;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    let v40 = v34++;
FuzzerInjectionPoint(38);
    v40--;
FuzzerInjectionPoint(39);
    const v42 = v40 / v40;
FuzzerInjectionPoint(40);
    const v46 = {

        [v27](a44) {
FuzzerInjectionPoint(42);
            a44.localeCompare(v42);
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    eval(v13);
FuzzerInjectionPoint(46);
    return v6;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f2(v0, f2, Uint8Array);
FuzzerInjectionPoint(49);
f2();
FuzzerInjectionPoint(50);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(51);
f2(f2, f2, v0);