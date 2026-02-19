
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3(a4) {
FuzzerInjectionPoint(3);
        return a4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f3(f3);
FuzzerInjectionPoint(6);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    v6[2] = v6;
FuzzerInjectionPoint(8);
    const v8 = Symbol.toPrimitive;
FuzzerInjectionPoint(9);
    let v10;
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
    const t0 = 16n;
FuzzerInjectionPoint(12);
    v10 = t0();
FuzzerInjectionPoint(13);
    } catch (e) {}
FuzzerInjectionPoint(14);
    try { v10(); } catch (e) {}
FuzzerInjectionPoint(15);
    const v13 = [-268435456,35055,-4294967297,561981768,-21132,-1];
FuzzerInjectionPoint(16);
    function f14() {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    `4294967295${647512162n}1073741824${f14}bdP${16n}d${v13}arguments`;
FuzzerInjectionPoint(19);
    const v16 = v8.description;
FuzzerInjectionPoint(20);
    function f17() {
FuzzerInjectionPoint(21);
        return 647512162n;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    let v18;
FuzzerInjectionPoint(24);
    try { v18 = v6(); } catch (e) {}
FuzzerInjectionPoint(25);
    const v19 = v18 ?? v18;
FuzzerInjectionPoint(26);
    let v20 = 4294967296;
FuzzerInjectionPoint(27);
    v20--;
FuzzerInjectionPoint(28);
    const v23 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(29);
    const v24 = v23.bind(f2, v19);
FuzzerInjectionPoint(30);
    v24.name = v24;
FuzzerInjectionPoint(31);
    const v26 = {};
FuzzerInjectionPoint(32);
    let v27 = 1000;
FuzzerInjectionPoint(33);
    const v28 = v27--;
FuzzerInjectionPoint(34);
    const v29 = new ArrayBuffer(v24, v13);
FuzzerInjectionPoint(35);
    new DataView(v29);
FuzzerInjectionPoint(36);
    const v32 = v23.call(v20);
FuzzerInjectionPoint(37);
    const v33 = v32.toLocaleString();
FuzzerInjectionPoint(38);
    let v34;
FuzzerInjectionPoint(39);
    try { v34 = v33.toWellFormed(DataView, v6, v33, ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(40);
    v34[10] = v34;
FuzzerInjectionPoint(41);
    const v35 = v32.toPrecision();
FuzzerInjectionPoint(42);
    const v36 = v35 ?? v35;
FuzzerInjectionPoint(43);
    const v37 = {};
FuzzerInjectionPoint(44);
    const v38 = v37.valueOf();
FuzzerInjectionPoint(45);
    v38 ?? v38;
FuzzerInjectionPoint(46);
    function f40(a41, a42) {
FuzzerInjectionPoint(47);
        return v33;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    const v43 = f40();
FuzzerInjectionPoint(50);
    const v45 = Date.UTC(v20);
FuzzerInjectionPoint(51);
    v45 / v45;
FuzzerInjectionPoint(52);
    for (let v47 = 0; v47 < 5; v47++) {
FuzzerInjectionPoint(53);
        const v48 = v6[v47];
FuzzerInjectionPoint(54);
        const v49 = v48 / v48;
FuzzerInjectionPoint(55);
        v49 >>> v49;
FuzzerInjectionPoint(56);
        const v51 = /Aa|bc/mdi;
FuzzerInjectionPoint(57);
        function f52(a53, a54) {
FuzzerInjectionPoint(58);
            return v28;
FuzzerInjectionPoint(59);
        }
FuzzerInjectionPoint(60);
        const v55 = [-1000000000.0,1.0,1e-15,1000000000000.0,-0.0,-81.27764816663489,-2.220446049250313e-16,-538337.8488971952];
FuzzerInjectionPoint(61);
        const v56 = [-1000000000000.0];
FuzzerInjectionPoint(62);
        const v57 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];
FuzzerInjectionPoint(63);
        const v59 = [1.2415723397903414e+308];
FuzzerInjectionPoint(64);
        class C60 {

        }
FuzzerInjectionPoint(66);
        const v61 = new C60();
FuzzerInjectionPoint(67);
        for (const v63 of v16) {
FuzzerInjectionPoint(68);
        }
FuzzerInjectionPoint(69);
        f17();
FuzzerInjectionPoint(70);
        [v36,v37,v20,v61];
FuzzerInjectionPoint(71);
        const t68 = 6;
FuzzerInjectionPoint(72);
        t68[WeakMap] = v59;
FuzzerInjectionPoint(73);
        const v66 = v18 < v55;
FuzzerInjectionPoint(74);
        !v66;
FuzzerInjectionPoint(75);
        const v68 = v66 ? v18 : v55;
FuzzerInjectionPoint(76);
        v68.copyWithin(Uint8Array, v68);
FuzzerInjectionPoint(77);
        let v70 = -1358322647;
FuzzerInjectionPoint(78);
        Math.sqrt(v56);
FuzzerInjectionPoint(79);
        const v73 = 946.0788051493657 << v59;
FuzzerInjectionPoint(80);
        v70++;
FuzzerInjectionPoint(81);
        v57 / v73;
FuzzerInjectionPoint(82);
        let v76 = new WebAssembly.Tag({parameters: ["f32", "i64", "i64", "i32", "f32", "f32", "i64", "f64", "i32", "f64"]});
FuzzerInjectionPoint(83);
        const v77 = {};
FuzzerInjectionPoint(84);
        const v78 = [];
FuzzerInjectionPoint(85);
        const v79 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(91);
        const v80 = v79.constructor;
FuzzerInjectionPoint(92);
        try { v80(v80, f2); } catch (e) {}
FuzzerInjectionPoint(93);
        v79 << v78;
FuzzerInjectionPoint(94);
        const t96 = v51.constructor;
FuzzerInjectionPoint(95);
        t96.e = v43;
FuzzerInjectionPoint(96);
        class C84 extends WeakMap {

        }
FuzzerInjectionPoint(98);
        const v85 = [Uint8Array,Uint8Array,Uint8Array,Uint8Array];
FuzzerInjectionPoint(99);
        v85.slice(v47, 6);
FuzzerInjectionPoint(100);
        const v87 = v85.copyWithin;
FuzzerInjectionPoint(101);
        v87.name = v87;
FuzzerInjectionPoint(102);
    }
FuzzerInjectionPoint(103);
    return v19;
FuzzerInjectionPoint(104);
}
FuzzerInjectionPoint(105);
f2();
FuzzerInjectionPoint(106);
f2();
FuzzerInjectionPoint(107);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(108);
f2();