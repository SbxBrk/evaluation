
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /G/mvi;
FuzzerInjectionPoint(2);
const v1 = /[a-zA-Z0-9]Fa|b/dsgi;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = f2();
FuzzerInjectionPoint(6);
const v5 = f2(v4);
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    const v8 = {};
FuzzerInjectionPoint(9);
    v8.e = v8;
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f7();
FuzzerInjectionPoint(13);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(14);
    const v16 = a14 ?? a14;
FuzzerInjectionPoint(15);
    const v17 = a14 ?? a14;
FuzzerInjectionPoint(16);
    const v18 = v17?.__defineGetter__;
FuzzerInjectionPoint(17);
    try { v18(a14, v17); } catch (e) {}
FuzzerInjectionPoint(18);
    const v21 = (v17 ?? v17)?.e;
FuzzerInjectionPoint(19);
    try { v21(v17, a14, v16); } catch (e) {}
FuzzerInjectionPoint(20);
    const v23 = v17 ?? v17;
FuzzerInjectionPoint(21);
    const v24 = v23?.e;
FuzzerInjectionPoint(22);
    try { v24(v1, v23, v23); } catch (e) {}
FuzzerInjectionPoint(23);
    const v26 = a14 ?? a14;
FuzzerInjectionPoint(24);
    const v27 = v26?.e;
FuzzerInjectionPoint(25);
    try { v27(v16); } catch (e) {}
FuzzerInjectionPoint(26);
    const v29 = v26?.e;
FuzzerInjectionPoint(27);
    try { v29(1024, a13, v17); } catch (e) {}
FuzzerInjectionPoint(28);
    const v31 = v26 ?? v26;
FuzzerInjectionPoint(29);
    v31 ?? v31;
FuzzerInjectionPoint(30);
    const v33 = v31 ?? v31;
FuzzerInjectionPoint(31);
    v33 ?? v33;
FuzzerInjectionPoint(32);
    const v35 = a13?.constructor;
FuzzerInjectionPoint(33);
    try { v35(); } catch (e) {}
FuzzerInjectionPoint(34);
    const v37 = a14 ?? a14;
FuzzerInjectionPoint(35);
    const v38 = v37?.constructor;
FuzzerInjectionPoint(36);
    try { v38(v23); } catch (e) {}
FuzzerInjectionPoint(37);
    v37 ?? v37;
FuzzerInjectionPoint(38);
    const v41 = v37 ?? v37;
FuzzerInjectionPoint(39);
    const v42 = v37 ?? v37;
FuzzerInjectionPoint(40);
    const v43 = v42?.e;
FuzzerInjectionPoint(41);
    try { v43(v42); } catch (e) {}
FuzzerInjectionPoint(42);
    const v46 = (v42 ?? v42)?.e;
FuzzerInjectionPoint(43);
    try { v46(v41, v0, v41); } catch (e) {}
FuzzerInjectionPoint(44);
    const v48 = v37 ?? v37;
FuzzerInjectionPoint(45);
    const v49 = v48?.e;
FuzzerInjectionPoint(46);
    try { v49(v49); } catch (e) {}
FuzzerInjectionPoint(47);
    v48 ?? v48;
FuzzerInjectionPoint(48);
    const v52 = v48 ?? v9;
FuzzerInjectionPoint(49);
    const v53 = v52.e;
FuzzerInjectionPoint(50);
    try { v53(v52, v48); } catch (e) {}
FuzzerInjectionPoint(51);
    const v55 = v48 ?? v48;
FuzzerInjectionPoint(52);
    const v56 = v55?.__lookupGetter__;
FuzzerInjectionPoint(53);
    try { v56(v35, v17, v1); } catch (e) {}
FuzzerInjectionPoint(54);
    v55 ?? v55;
FuzzerInjectionPoint(55);
    const v59 = v55 ?? v55;
FuzzerInjectionPoint(56);
    const v60 = v59?.e;
FuzzerInjectionPoint(57);
    try { v60(); } catch (e) {}
FuzzerInjectionPoint(58);
    const v62 = v59 ?? v59;
FuzzerInjectionPoint(59);
    const v64 = (v62 ?? v62)?.e;
FuzzerInjectionPoint(60);
    try { v64(v4); } catch (e) {}
FuzzerInjectionPoint(61);
    const v67 = (a14 ?? a14)?.e;
FuzzerInjectionPoint(62);
    try { v67(a13, v5); } catch (e) {}
FuzzerInjectionPoint(63);
    BigUint64Array[185];
FuzzerInjectionPoint(64);
    const v70 = a13 ?? 512;
FuzzerInjectionPoint(65);
    v70 / v70;
FuzzerInjectionPoint(66);
    v70.e = v70;
FuzzerInjectionPoint(67);
    const v72 = v31 ?? v70;
FuzzerInjectionPoint(68);
    const v73 = v72.__defineSetter__;
FuzzerInjectionPoint(69);
    try { v73(); } catch (e) {}
FuzzerInjectionPoint(70);
    v72 ?? f7;
FuzzerInjectionPoint(71);
    a14?.g;
FuzzerInjectionPoint(72);
    return v41;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
f12(1024, v1, v0);
FuzzerInjectionPoint(75);
f12(f7, v9);
FuzzerInjectionPoint(76);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(77);
f12();
FuzzerInjectionPoint(78);