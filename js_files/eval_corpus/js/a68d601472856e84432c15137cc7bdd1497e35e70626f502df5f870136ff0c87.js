
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /G/mvi;
FuzzerInjectionPoint(2);
const v2 = /[a-zA-Z0-9]Fa|b/dsgi;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    v5.e = v5;
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v6 = f4();
FuzzerInjectionPoint(9);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(10);
    const v11 = a9 ?? a9;
FuzzerInjectionPoint(11);
    const v12 = a9 ?? a9;
FuzzerInjectionPoint(12);
    const v13 = v12?.__defineGetter__;
FuzzerInjectionPoint(13);
    try { v13(a9, v12); } catch (e) {}
FuzzerInjectionPoint(14);
    const v15 = v12 ?? v12;
FuzzerInjectionPoint(15);
    const v16 = v15?.e;
FuzzerInjectionPoint(16);
    try { v16(v12, a9, v11); } catch (e) {}
FuzzerInjectionPoint(17);
    const v18 = v12 ?? v12;
FuzzerInjectionPoint(18);
    try { v18(v2, v18, v18); } catch (e) {}
FuzzerInjectionPoint(19);
    const v20 = a9 ?? a9;
FuzzerInjectionPoint(20);
    const v21 = v20?.e;
FuzzerInjectionPoint(21);
    try { v21(v15); } catch (e) {}
FuzzerInjectionPoint(22);
    const v23 = v20?.e;
FuzzerInjectionPoint(23);
    try { v23(1024, a8, v12); } catch (e) {}
FuzzerInjectionPoint(24);
    v20 ?? v20;
FuzzerInjectionPoint(25);
    const v26 = v20?.constructor;
FuzzerInjectionPoint(26);
    try { v26(); } catch (e) {}
FuzzerInjectionPoint(27);
    const v28 = a9 ?? a9;
FuzzerInjectionPoint(28);
    const v29 = v28?.constructor;
FuzzerInjectionPoint(29);
    try { v29(v18); } catch (e) {}
FuzzerInjectionPoint(30);
    const v31 = v28 ?? v28;
FuzzerInjectionPoint(31);
    const v32 = v28 ?? v28;
FuzzerInjectionPoint(32);
    const v33 = v32?.e;
FuzzerInjectionPoint(33);
    try { v33(v32); } catch (e) {}
FuzzerInjectionPoint(34);
    const v35 = v32?.e;
FuzzerInjectionPoint(35);
    try { v35(v31, v1, v31); } catch (e) {}
FuzzerInjectionPoint(36);
    const v37 = v28?.e;
FuzzerInjectionPoint(37);
    try { v37(v2, v21, 1024); } catch (e) {}
FuzzerInjectionPoint(38);
    v28 ?? v28;
FuzzerInjectionPoint(39);
    try { v20(v6, v28); } catch (e) {}
FuzzerInjectionPoint(40);
    const v41 = v28 ?? v28;
FuzzerInjectionPoint(41);
    const v42 = v41?.__lookupGetter__;
FuzzerInjectionPoint(42);
    try { v42(v26, v12); } catch (e) {}
FuzzerInjectionPoint(43);
    v6 ?? v41;
FuzzerInjectionPoint(44);
    v28 && Int32Array;
FuzzerInjectionPoint(45);
    return v18;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f7(1024, v2);
FuzzerInjectionPoint(48);
f7(f4, v6);
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(50);
f7();
FuzzerInjectionPoint(51);