
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = ({}).toString();
FuzzerInjectionPoint(3);
    return v3.concat(v3);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    const v10 = f1();
FuzzerInjectionPoint(7);
    const v14 = new BigInt64Array(a9);
FuzzerInjectionPoint(8);
    v14.toSorted(f1);
FuzzerInjectionPoint(9);
    const v17 = -Uint8ClampedArray;
FuzzerInjectionPoint(10);
    const v18 = 0 & 0.0;
FuzzerInjectionPoint(11);
    const v20 = new Uint8Array();
FuzzerInjectionPoint(12);
    v20.indexOf(v20, a7);
FuzzerInjectionPoint(13);
    const v22 = Math.acosh(v17);
FuzzerInjectionPoint(14);
    const v23 = v22 ?? a7;
FuzzerInjectionPoint(15);
    const v24 = v23 ?? v23;
FuzzerInjectionPoint(16);
    const v25 = v24 ?? v24;
FuzzerInjectionPoint(17);
    v25 * v25;
FuzzerInjectionPoint(18);
    function f27(a28, a29) {
FuzzerInjectionPoint(19);
        return f27;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v30 = a8 ?? a8;
FuzzerInjectionPoint(22);
    const v31 = v30 ?? v30;
FuzzerInjectionPoint(23);
    v31 ?? v31;
FuzzerInjectionPoint(24);
    let v33 = 0;
FuzzerInjectionPoint(25);
    do {
FuzzerInjectionPoint(26);
        const v34 = {};
FuzzerInjectionPoint(27);
        v33++;
FuzzerInjectionPoint(28);
    } while (v33 < 4)
FuzzerInjectionPoint(29);
    const v40 = ~v10;
FuzzerInjectionPoint(30);
    Math.pow(-9007199254740991, f6);
FuzzerInjectionPoint(31);
    const v42 = v40 && -9007199254740991;
FuzzerInjectionPoint(32);
    const v43 = a8--;
FuzzerInjectionPoint(33);
    const v44 = -65537 / -65537;
FuzzerInjectionPoint(34);
    v44 & v44;
FuzzerInjectionPoint(35);
    const v47 = f1();
FuzzerInjectionPoint(36);
    f1(v47, 3, v47);
FuzzerInjectionPoint(37);
    function f49(a50, a51, a52) {
FuzzerInjectionPoint(38);
        return v44;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    const v53 = f49(v18);
FuzzerInjectionPoint(41);
    f49(v53, v53);
FuzzerInjectionPoint(42);
    const v55 = ~Int32Array;
FuzzerInjectionPoint(43);
    v55 | v55;
FuzzerInjectionPoint(44);
    function f57(a58, a59, a60) {
FuzzerInjectionPoint(45);
        return v22;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    const v61 = [-57860,10];
FuzzerInjectionPoint(48);
    function f62(a63, a64, a65) {
FuzzerInjectionPoint(49);
        v61[a65];
FuzzerInjectionPoint(50);
        return a64;
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    %OptimizeFunctionOnNextCall(f62);
FuzzerInjectionPoint(53);
    const v67 = f57.bind;
FuzzerInjectionPoint(54);
    function f68(a69, a70, a71, a72) {
FuzzerInjectionPoint(55);
        ([-1000000.0,-892.008044155704,0.5268205679540252,0.8181032004467159,854.2557257679302,-2.220446049250313e-16,1.0,-485.23640700516717,Infinity]).reduce(f68);
FuzzerInjectionPoint(56);
        return a71;
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    let v75;
FuzzerInjectionPoint(59);
    try { v75 = v67(Uint8ClampedArray, v42, Math, v43); } catch (e) {}
FuzzerInjectionPoint(60);
    const v76 = v75 ?? v75;
FuzzerInjectionPoint(61);
    v76 ?? v76;
FuzzerInjectionPoint(62);
    let v78;
FuzzerInjectionPoint(63);
    try { v78 = v67(); } catch (e) {}
FuzzerInjectionPoint(64);
    const v79 = v78 ?? v78;
FuzzerInjectionPoint(65);
    v79 ?? v79;
FuzzerInjectionPoint(66);
    const v81 = a7 ?? a7;
FuzzerInjectionPoint(67);
    const v82 = v81 ?? v81;
FuzzerInjectionPoint(68);
    v82 ?? v82;
FuzzerInjectionPoint(69);
    let v84 = 1024;
FuzzerInjectionPoint(70);
    v84++;
FuzzerInjectionPoint(71);
    let v87 = Uint16Array.length;
FuzzerInjectionPoint(72);
    v87--;
FuzzerInjectionPoint(73);
    function f89(a90) {
FuzzerInjectionPoint(74);
        return a90;
FuzzerInjectionPoint(75);
    }
FuzzerInjectionPoint(76);
    f89.length = f89;
FuzzerInjectionPoint(77);
    return v87;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
const v91 = f6();
FuzzerInjectionPoint(80);
f6();
FuzzerInjectionPoint(81);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(82);
f6(f1, Uint8ClampedArray, v91);
FuzzerInjectionPoint(83);