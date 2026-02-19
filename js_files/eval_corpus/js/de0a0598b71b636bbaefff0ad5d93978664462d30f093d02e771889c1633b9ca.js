
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(3);
        function f7(a8, a9) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
        const v12 = new Uint8Array(255);
FuzzerInjectionPoint(6);
        v12.find(f7);
FuzzerInjectionPoint(7);
        function f14() {
FuzzerInjectionPoint(8);
            return f14;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v24 = {

            get g() {
FuzzerInjectionPoint(12);
                class C17 {

                    constructor(a19, a20) {
FuzzerInjectionPoint(14);
                    }

                }
FuzzerInjectionPoint(16);
                try {
FuzzerInjectionPoint(17);
                } catch(e21) {
FuzzerInjectionPoint(18);
                    const t6 = e21.constructor;
FuzzerInjectionPoint(19);
                    t6();
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                return 64;
FuzzerInjectionPoint(22);
            },

        };
FuzzerInjectionPoint(24);
        %PrepareFunctionForOptimization(f14);
FuzzerInjectionPoint(25);
        %OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(26);
        f14();
FuzzerInjectionPoint(27);
        for (let v27 = 0; v27 < 250; v27++) {
FuzzerInjectionPoint(28);
            v27 < 7;
FuzzerInjectionPoint(29);
            new Date();
FuzzerInjectionPoint(30);
            v27++;
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
    }

}
FuzzerInjectionPoint(34);
new Uint8ClampedArray(536870888);
FuzzerInjectionPoint(35);
const v36 = [NaN,0.7158229625877318,Infinity,-714130.8683171929,3.0,89.88312061607235,1000000000000.0,Infinity];
FuzzerInjectionPoint(36);
const v37 = [449.5631501106536,0.3627753962059366,1.7976931348623157e+308,Infinity,-5.0,1.28193087278821e+308,-1.3464067296401868e+308,-5.0,-576806.2511913211,1.7976931348623157e+308];
FuzzerInjectionPoint(37);
[6.842773301073905,1.1826883289857375e+308,Infinity,1000000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(38);
class C39 {

    n(a41) {
FuzzerInjectionPoint(40);
        ([2.0,-1000000000000.0,NaN,-3.5201977056651312,-2.220446049250313e-16,-2.0,0.6931550841903995,1.7976931348623157e+308]).toLocaleString();
FuzzerInjectionPoint(41);
        const v46 = new Int16Array(64, a41, C39);
FuzzerInjectionPoint(42);
        new Uint16Array(v46, v36, 64, Uint16Array);
FuzzerInjectionPoint(43);
        const v54 = new BigUint64Array(-184867043);
FuzzerInjectionPoint(44);
        try { new Uint8ClampedArray(v54, 0); } catch (e) {}
FuzzerInjectionPoint(45);
        return this;
FuzzerInjectionPoint(46);
    }

}
FuzzerInjectionPoint(48);
const v57 = new C39();
FuzzerInjectionPoint(49);
v37.__proto__ = C39;
FuzzerInjectionPoint(50);
function f58() {
FuzzerInjectionPoint(51);
    return v37;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
function f59(a60, a61, a62) {
FuzzerInjectionPoint(54);
    return v57;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
const v64 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

    0x02, 0x60, 0x03, 0x6F, 0x6F, 0x6F, 0x01, 0x6F, 0x60, 0x00,

    0x01, 0x6F, 0x02, 0x2F, 0x02, 0x07, 0x69, 0x6D, 0x70, 0x6F,

    0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74,

    0x5F, 0x30, 0x5F, 0x76, 0x35, 0x39, 0x00, 0x00, 0x07, 0x69,

    0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73, 0x0C, 0x69, 0x6D, 0x70,

    0x6F, 0x72, 0x74, 0x5F, 0x31, 0x5F, 0x76, 0x35, 0x38, 0x00,

    0x01, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

    0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x0D, 0x01, 0x02, 0x00,

    0x41, 0x00, 0x0B, 0x00, 0x05, 0x00, 0x00, 0x01, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])),

{ imports: {

    import_0_v59: f59,

    import_1_v58: f58,

} });
FuzzerInjectionPoint(74);
const v65 = new C3(C3);
FuzzerInjectionPoint(75);
const v66 = new C3("-9223372036854775807");
FuzzerInjectionPoint(76);
const v67 = new C3(v66);
FuzzerInjectionPoint(77);
function f70(a71, a72, a73) {
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
const v74 = f70(f70, "-9223372036854775807", v65);
FuzzerInjectionPoint(80);
f70("-9223372036854775807", v66, v67);
FuzzerInjectionPoint(81);
class C76 {

}
FuzzerInjectionPoint(83);
class C77 {

}
FuzzerInjectionPoint(85);
this.e = C77;
FuzzerInjectionPoint(86);
f70(f70, "-9223372036854775807", v74);
FuzzerInjectionPoint(87);
function f80(a81, a82, a83) {
FuzzerInjectionPoint(88);
    -({})[4];
FuzzerInjectionPoint(89);
    return f80;
FuzzerInjectionPoint(90);
}
FuzzerInjectionPoint(91);
%OptimizeFunctionOnNextCall(f80(f80, f80, f80));
FuzzerInjectionPoint(92);
function f88() {
FuzzerInjectionPoint(93);
    return f88;
FuzzerInjectionPoint(94);
}
FuzzerInjectionPoint(95);
function f89(a90) {
FuzzerInjectionPoint(96);
    return {};
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
const v92 = f89();
FuzzerInjectionPoint(99);
const v95 = new Int32Array(100);
FuzzerInjectionPoint(100);
const v96 = v95[61];
FuzzerInjectionPoint(101);
function f98(a99, a100) {
FuzzerInjectionPoint(102);
    a99 + a99;
FuzzerInjectionPoint(103);
    -a100;
FuzzerInjectionPoint(104);
    a100 ?? a100;
FuzzerInjectionPoint(105);
    const v104 = -f98;
FuzzerInjectionPoint(106);
    v104 / v104;
FuzzerInjectionPoint(107);
    const v106 = {

        [a99]: a99,

        [WeakSet]: a100,

        h: a99,

        [a100]: WeakSet,

        b: v37,

        __proto__: a100,

        c: f88,

        [v92]: v92,

        f: v104,

    };
FuzzerInjectionPoint(118);
    v96[0] = v106;
FuzzerInjectionPoint(119);
    const v107 = v106[0];
FuzzerInjectionPoint(120);
    try { v107(536870888); } catch (e) {}
FuzzerInjectionPoint(121);
}