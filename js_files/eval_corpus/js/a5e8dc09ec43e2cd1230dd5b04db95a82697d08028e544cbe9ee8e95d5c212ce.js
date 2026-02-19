
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    a7 ?? a7;
FuzzerInjectionPoint(7);
    a5 ?? a5;
FuzzerInjectionPoint(8);
    const v10 = a7 ?? a7;
FuzzerInjectionPoint(9);
    v10 ?? v10;
FuzzerInjectionPoint(10);
    const v12 = a6 ?? a6;
FuzzerInjectionPoint(11);
    v12 ?? v12;
FuzzerInjectionPoint(12);
    v12 ?? v12;
FuzzerInjectionPoint(13);
    Array.name;
FuzzerInjectionPoint(14);
    let v17;
FuzzerInjectionPoint(15);
    try { v17 = Array(); } catch (e) {}
FuzzerInjectionPoint(16);
    try { v17.toString(); } catch (e) {}
FuzzerInjectionPoint(17);
    let v19;
FuzzerInjectionPoint(18);
    try { v19 = v17.find(v3); } catch (e) {}
FuzzerInjectionPoint(19);
    v19 ?? v19;
FuzzerInjectionPoint(20);
    let v22 = 103 >>> 103;
FuzzerInjectionPoint(21);
    const v24 = new Float64Array();
FuzzerInjectionPoint(22);
    v24.__proto__ = Uint32Array;
FuzzerInjectionPoint(23);
    const v26 = [348.8277428642059];
FuzzerInjectionPoint(24);
    v26[0] = v26;
FuzzerInjectionPoint(25);
    const v27 = { __proto__: v26 };
FuzzerInjectionPoint(26);
    v22++;
FuzzerInjectionPoint(27);
    const v29 = Array();
FuzzerInjectionPoint(28);
    const v30 = v29?.map;
FuzzerInjectionPoint(29);
    let v31;
FuzzerInjectionPoint(30);
    try { v31 = v30(); } catch (e) {}
FuzzerInjectionPoint(31);
    v31 ?? v31;
FuzzerInjectionPoint(32);
    v29[103] = -0.0;
FuzzerInjectionPoint(33);
    return f4;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f4(f4, f0, f0);
FuzzerInjectionPoint(36);
const v35 = f4(f0, f4, f4);
FuzzerInjectionPoint(37);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(38);
f4(v35, v3, f4);
FuzzerInjectionPoint(39);