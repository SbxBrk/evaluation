
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return Uint32Array;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
        a9--;
FuzzerInjectionPoint(7);
        const v12 = new Float32Array();
FuzzerInjectionPoint(8);
        const v13 = a9 ?? a9;
FuzzerInjectionPoint(9);
        const v14 = a9 ?? a9;
FuzzerInjectionPoint(10);
        let v15;
FuzzerInjectionPoint(11);
        try {
FuzzerInjectionPoint(12);
        const t0 = 1202;
FuzzerInjectionPoint(13);
        v15 = t0();
FuzzerInjectionPoint(14);
        } catch (e) {}
FuzzerInjectionPoint(15);
        const v16 = v14 ?? v13;
FuzzerInjectionPoint(16);
        v16.from = v15;
FuzzerInjectionPoint(17);
        const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(18);
        for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(19);
            const v20 = ("undefined").fontcolor(v13, "undefined", f4);
FuzzerInjectionPoint(20);
            new Float32Array(v15, v20, v14);
FuzzerInjectionPoint(21);
            new Uint32Array(v20);
FuzzerInjectionPoint(22);
            new Int8Array();
FuzzerInjectionPoint(23);
            const v25 = v20.fixed();
FuzzerInjectionPoint(24);
            const t22 = "undefined";
FuzzerInjectionPoint(25);
            delete t22[v20];
FuzzerInjectionPoint(26);
            Object.defineProperty(v17, 0, { enumerable: true, value: v25 });
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        let v27 = a9 ?? a9;
FuzzerInjectionPoint(29);
        const t28 = "test";
FuzzerInjectionPoint(30);
        t28[1073741824] = v27;
FuzzerInjectionPoint(31);
        let v28;
FuzzerInjectionPoint(32);
        try { v28 = v27(v16, v27); } catch (e) {}
FuzzerInjectionPoint(33);
        const v29 = a9 ?? a9;
FuzzerInjectionPoint(34);
        v29.c = v14;
FuzzerInjectionPoint(35);
        let v30;
FuzzerInjectionPoint(36);
        try { v30 = v29.from(f4, v12, v29, f7); } catch (e) {}
FuzzerInjectionPoint(37);
        const v31 = new Float32Array(v28, v30, v28);
FuzzerInjectionPoint(38);
        const v32 = v31.constructor;
FuzzerInjectionPoint(39);
        v32.length = v32;
FuzzerInjectionPoint(40);
        new v32(v13);
FuzzerInjectionPoint(41);
        ++v27;
FuzzerInjectionPoint(42);
        class C36 extends ("test").constructor {

        }
FuzzerInjectionPoint(44);
        ([-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873]).toLocaleString().charAt(v16);
FuzzerInjectionPoint(45);
        v27 ^ v27;
FuzzerInjectionPoint(46);
        return Float32Array;
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f7();
FuzzerInjectionPoint(49);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(50);
    return Uint32Array;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f1(f1(f1));
FuzzerInjectionPoint(53);
f1(Uint32Array);