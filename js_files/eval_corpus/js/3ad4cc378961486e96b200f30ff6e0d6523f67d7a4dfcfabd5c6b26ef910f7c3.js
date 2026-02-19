
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a2 ?? a2;
FuzzerInjectionPoint(3);
    const v6 = a3 ?? a3;
FuzzerInjectionPoint(4);
    const v7 = v6?.call;
FuzzerInjectionPoint(5);
    try { v7(v5); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = v6 ?? v6;
FuzzerInjectionPoint(7);
    v9 ?? v9;
FuzzerInjectionPoint(8);
    const v11 = a2 ?? a2;
FuzzerInjectionPoint(9);
    const v12 = v11 ?? v11;
FuzzerInjectionPoint(10);
    const v13 = v12 ?? v12;
FuzzerInjectionPoint(11);
    const v14 = v13 ?? v13;
FuzzerInjectionPoint(12);
    const v15 = v14 ?? v14;
FuzzerInjectionPoint(13);
    const v16 = v15?.h;
FuzzerInjectionPoint(14);
    try { v16(a3, v16, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(15);
    const v18 = a4 ?? a4;
FuzzerInjectionPoint(16);
    const v19 = v18 ?? v18;
FuzzerInjectionPoint(17);
    const v20 = v19?.h;
FuzzerInjectionPoint(18);
    try { v20(Uint8Array, v19); } catch (e) {}
FuzzerInjectionPoint(19);
    const v22 = v18 ?? v18;
FuzzerInjectionPoint(20);
    const v23 = v22 ?? v22;
FuzzerInjectionPoint(21);
    const v24 = v18 ?? v18;
FuzzerInjectionPoint(22);
    v24 ?? v24;
FuzzerInjectionPoint(23);
    const v26 = a2 ?? a2;
FuzzerInjectionPoint(24);
    const v27 = v26 ?? v26;
FuzzerInjectionPoint(25);
    v27 ?? v27;
FuzzerInjectionPoint(26);
    const v29 = a2 ?? a2;
FuzzerInjectionPoint(27);
    const v30 = v29?.e;
FuzzerInjectionPoint(28);
    try { v30(a3, v15); } catch (e) {}
FuzzerInjectionPoint(29);
    const v32 = v29 ?? v29;
FuzzerInjectionPoint(30);
    const v34 = new Date();
FuzzerInjectionPoint(31);
    v34.setFullYear();
FuzzerInjectionPoint(32);
    let v36 = -2.0;
FuzzerInjectionPoint(33);
    function f37(a38, a39, a40, a41) {
FuzzerInjectionPoint(34);
        return v23;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    const v42 = v36++;
FuzzerInjectionPoint(37);
    const v43 = v42 / v42;
FuzzerInjectionPoint(38);
    const v48 = {

        ["buffer"](a46) {
FuzzerInjectionPoint(40);
            a46.localeCompare(v43);
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
    a3 ?? v32;
FuzzerInjectionPoint(44);
    eval();
FuzzerInjectionPoint(45);
    return a3;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v52 = f1();
FuzzerInjectionPoint(48);
const v53 = f1(f1, v52, v52);
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(50);
f1(v52, v53, v53);