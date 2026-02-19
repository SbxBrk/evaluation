
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f6() {
FuzzerInjectionPoint(3);
        return "test";
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        const v11 = a8.toString;
FuzzerInjectionPoint(7);
        let v12;
FuzzerInjectionPoint(8);
        try { v12 = v11(v11); } catch (e) {}
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            const v13 = new f6();
FuzzerInjectionPoint(11);
            Uint32Array(v13, a8, a10);
FuzzerInjectionPoint(12);
        } catch(e16) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        a9 / a9;
FuzzerInjectionPoint(15);
        try { v11(a8, a9); } catch (e) {}
FuzzerInjectionPoint(16);
        const v19 = a9 ?? a9;
FuzzerInjectionPoint(17);
        v19.length = v19;
FuzzerInjectionPoint(18);
        v19[0] = v19;
FuzzerInjectionPoint(19);
        function f20(a21, a22, a23) {
FuzzerInjectionPoint(20);
            const v24 = {};
FuzzerInjectionPoint(21);
            return a8;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        f20();
FuzzerInjectionPoint(24);
        const v26 = a9 ?? a9;
FuzzerInjectionPoint(25);
        v26.a = v26;
FuzzerInjectionPoint(26);
        const v27 = v26 ?? v26;
FuzzerInjectionPoint(27);
        v27(a8, a1, f0).repeat();
FuzzerInjectionPoint(28);
        const v30 = a9 ?? a9;
FuzzerInjectionPoint(29);
        v30.caller = v30;
FuzzerInjectionPoint(30);
        const v31 = v30?.a;
FuzzerInjectionPoint(31);
        let v32;
FuzzerInjectionPoint(32);
        try { v32 = new v31(); } catch (e) {}
FuzzerInjectionPoint(33);
        new Float64Array();
FuzzerInjectionPoint(34);
        let v35;
FuzzerInjectionPoint(35);
        try { v35 = v32.constructor(a8, Float64Array, f7); } catch (e) {}
FuzzerInjectionPoint(36);
        const t35 = "test";
FuzzerInjectionPoint(37);
        t35[1073741824] = v30;
FuzzerInjectionPoint(38);
        try { v30.blink(f6, a9, a1, v19); } catch (e) {}
FuzzerInjectionPoint(39);
        const v37 = a9 ?? a9;
FuzzerInjectionPoint(40);
        v37.prototype = v37;
FuzzerInjectionPoint(41);
        try { v37.from("test", v35); } catch (e) {}
FuzzerInjectionPoint(42);
        const v39 = new Float32Array();
FuzzerInjectionPoint(43);
        const v40 = v39.constructor;
FuzzerInjectionPoint(44);
        v40.length;
FuzzerInjectionPoint(45);
        v40.length;
FuzzerInjectionPoint(46);
        const v43 = new v40();
FuzzerInjectionPoint(47);
        const v44 = v43.constructor;
FuzzerInjectionPoint(48);
        new v44(v37, f6, v44);
FuzzerInjectionPoint(49);
        v39.includes(f0, v12);
FuzzerInjectionPoint(50);
        const v47 = v37 ?? v37;
FuzzerInjectionPoint(51);
        v47.prototype(f0);
FuzzerInjectionPoint(52);
        ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString().charAt(v27);
FuzzerInjectionPoint(53);
        v30 ?? v30;
FuzzerInjectionPoint(54);
        v37(0, 0, v26);
FuzzerInjectionPoint(55);
        f6(v47, v19);
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    f7(f6, f6);
FuzzerInjectionPoint(58);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(59);
    return Float32Array;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
const v56 = f0();
FuzzerInjectionPoint(62);
f0(v56, f0(v56, v56));
FuzzerInjectionPoint(63);