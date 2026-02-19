
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /N(\xed\xb0\x80)\x01/mudsg;
FuzzerInjectionPoint(2);
const v2 = [16];
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
    a5 ?? a5;
FuzzerInjectionPoint(6);
    const v9 = a4 ?? a4;
FuzzerInjectionPoint(7);
    a6 ?? a6;
FuzzerInjectionPoint(8);
    const v11 = a4 ?? a4;
FuzzerInjectionPoint(9);
    v11 ?? v11;
FuzzerInjectionPoint(10);
    const v13 = v11 ?? v11;
FuzzerInjectionPoint(11);
    v13 ?? v13;
FuzzerInjectionPoint(12);
    class C15 {

    }
FuzzerInjectionPoint(14);
    const v16 = C15.name;
FuzzerInjectionPoint(15);
    let v17;
FuzzerInjectionPoint(16);
    try { v17 = C15.bind(); } catch (e) {}
FuzzerInjectionPoint(17);
    v17.name;
FuzzerInjectionPoint(18);
    try { Math.tanh(v11); } catch (e) {}
FuzzerInjectionPoint(19);
    try { Math.exp(v0); } catch (e) {}
FuzzerInjectionPoint(20);
    const v23 = new BigUint64Array(v13);
FuzzerInjectionPoint(21);
    try { v23.subarray(v9, v13); } catch (e) {}
FuzzerInjectionPoint(22);
    new BigInt64Array();
FuzzerInjectionPoint(23);
    const v28 = new Int16Array();
FuzzerInjectionPoint(24);
    Math.log10(Math);
FuzzerInjectionPoint(25);
    const v30 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(26);
    try { v30.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(27);
    const v32 = [-1000000.0];
FuzzerInjectionPoint(28);
    function f33(a34, a35, a36) {
FuzzerInjectionPoint(29);
        a35 ?? a35;
FuzzerInjectionPoint(30);
        a34[3];
FuzzerInjectionPoint(31);
        a36 ?? a36;
FuzzerInjectionPoint(32);
        const v40 = a36 ?? a36;
FuzzerInjectionPoint(33);
        const v41 = v40 ?? v40;
FuzzerInjectionPoint(34);
        const v42 = a34.caller;
FuzzerInjectionPoint(35);
        const v43 = v42 ?? v42;
FuzzerInjectionPoint(36);
        v43 ?? v43;
FuzzerInjectionPoint(37);
        Int32Array.a = Int32Array;
FuzzerInjectionPoint(38);
        const v46 = new Int32Array();
FuzzerInjectionPoint(39);
        const v47 = v46?.join;
FuzzerInjectionPoint(40);
        const v48 = v47?.constructor;
FuzzerInjectionPoint(41);
        try { new v48(); } catch (e) {}
FuzzerInjectionPoint(42);
        let v50;
FuzzerInjectionPoint(43);
        try { v50 = new v47(v46); } catch (e) {}
FuzzerInjectionPoint(44);
        let v51;
FuzzerInjectionPoint(45);
        try { v51 = v46.entries(); } catch (e) {}
FuzzerInjectionPoint(46);
        try { v51.every(Int32Array); } catch (e) {}
FuzzerInjectionPoint(47);
        try { v51.reduce(Int16Array); } catch (e) {}
FuzzerInjectionPoint(48);
        function f54(a55, a56, a57) {
FuzzerInjectionPoint(49);
            const v58 = { ...v46 };
FuzzerInjectionPoint(50);
            return v16;
FuzzerInjectionPoint(51);
        }
FuzzerInjectionPoint(52);
        try { f54(v40, v40, v50); } catch (e) {}
FuzzerInjectionPoint(53);
        const v60 = f54(v41, v2, v46);
FuzzerInjectionPoint(54);
        v60 ?? v60;
FuzzerInjectionPoint(55);
        let v62;
FuzzerInjectionPoint(56);
        try { v62 = v2.every(a35); } catch (e) {}
FuzzerInjectionPoint(57);
        v62 ?? v62;
FuzzerInjectionPoint(58);
        const v64 = v28.byteLength;
FuzzerInjectionPoint(59);
        v64 - v64;
FuzzerInjectionPoint(60);
        let v67;
FuzzerInjectionPoint(61);
        try { v67 = C15["sort"](); } catch (e) {}
FuzzerInjectionPoint(62);
        const v68 = v67 ?? v67;
FuzzerInjectionPoint(63);
        v68 ?? v68;
FuzzerInjectionPoint(64);
        const v70 = { h: v32 };
FuzzerInjectionPoint(65);
    }
FuzzerInjectionPoint(66);
    f33.length = f33;
FuzzerInjectionPoint(67);
    const v71 = f33("ubgg");
FuzzerInjectionPoint(68);
    v71 ?? v71;
FuzzerInjectionPoint(69);
    const v73 = f33(v30);
FuzzerInjectionPoint(70);
    v73 ?? v73;
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
f3();
FuzzerInjectionPoint(73);
f3();
FuzzerInjectionPoint(74);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(75);
f3(v0, v0, "ubgg");