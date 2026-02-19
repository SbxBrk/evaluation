
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0D,

    0x02, 0x60, 0x04, 0x7F, 0x7C, 0x7C, 0x7F, 0x00, 0x60, 0x02,

    0x7C, 0x7D, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

    0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00, 0x00,

    0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00,

    0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(9);
v8.length = 4096;
FuzzerInjectionPoint(10);
v8.exports;
FuzzerInjectionPoint(11);
new BigUint64Array(4096);
FuzzerInjectionPoint(12);
new BigInt64Array(10);
FuzzerInjectionPoint(13);
new Int32Array(434);
FuzzerInjectionPoint(14);
const v19 = [-1000000.0,1000000.0,8.613232731132603e+307,0.0,-492.0680482849331,-0.0,9.862020564537044,0.3465680549011244,-2.220446049250313e-16];
FuzzerInjectionPoint(15);
class C20 {

    constructor(a22, a23, a24) {
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const t25 = "arguments";
FuzzerInjectionPoint(20);
t25[9007199254740991n] = v8;
FuzzerInjectionPoint(21);
try {
FuzzerInjectionPoint(22);
    new BigUint64Array(v8, 10, 434);
FuzzerInjectionPoint(23);
} catch(e29) {
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v30 = new C20(268435440n, C20, v19);
FuzzerInjectionPoint(26);
function f31(a32) {
FuzzerInjectionPoint(27);
    return gc({ execution: "boolean" });
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v30.constructor = f31;
FuzzerInjectionPoint(30);
function f38() {
FuzzerInjectionPoint(31);
    const v41 = new Int8Array(1354);
FuzzerInjectionPoint(32);
    71 > 71;
FuzzerInjectionPoint(33);
    new Uint16Array(71);
FuzzerInjectionPoint(34);
    ~v41[921];
FuzzerInjectionPoint(35);
    new Float32Array();
FuzzerInjectionPoint(36);
    const v50 = v30.constructor;
FuzzerInjectionPoint(37);
    try { v50(64n, v50); } catch (e) {}
FuzzerInjectionPoint(38);
    let v52;
FuzzerInjectionPoint(39);
    try { v52 = new v50(); } catch (e) {}
FuzzerInjectionPoint(40);
    v52[2588481671] = v52;
FuzzerInjectionPoint(41);
    v52[2588481671];
FuzzerInjectionPoint(42);
    const t47 = -1;
FuzzerInjectionPoint(43);
    t47.__proto__ = 536870888n;
FuzzerInjectionPoint(44);
    function f58() {
FuzzerInjectionPoint(45);
        const v60 = new Set();
FuzzerInjectionPoint(46);
        function f61() {
FuzzerInjectionPoint(47);
            for (let v62 = 0; v62 < 10; v62++) {
FuzzerInjectionPoint(48);
            }
FuzzerInjectionPoint(49);
            Array();
FuzzerInjectionPoint(50);
            let [v65] = v60;
FuzzerInjectionPoint(51);
            return f61;
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
        Math.asinh();
FuzzerInjectionPoint(54);
        1e-15 + 1e-15;
FuzzerInjectionPoint(55);
        -2.220446049250313e-16 - -2.220446049250313e-16;
FuzzerInjectionPoint(56);
        -2.220446049250313e-16 >>> -2.220446049250313e-16;
FuzzerInjectionPoint(57);
        const v105 = {

            m(a75, a76) {
FuzzerInjectionPoint(59);
                let v79 = -1242605751;
FuzzerInjectionPoint(60);
                function F80(a82, a83) {
FuzzerInjectionPoint(61);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(62);
                    const t3 = this.constructor;
FuzzerInjectionPoint(63);
                    new t3();
FuzzerInjectionPoint(64);
                    a83 ?? a83;
FuzzerInjectionPoint(65);
                    a82.constructor.$1;
FuzzerInjectionPoint(66);
                    function f89() {
FuzzerInjectionPoint(67);
                        class C90 {

                        }
FuzzerInjectionPoint(69);
                        function f91() {
FuzzerInjectionPoint(70);
                            const v92 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(71);
                            for (let v93 = 0; v93 < 5; v93++) {
FuzzerInjectionPoint(72);
                                const v94 = v92[v93];
FuzzerInjectionPoint(73);
                                v94 || v94;
FuzzerInjectionPoint(74);
                            }
FuzzerInjectionPoint(75);
                            return v92;
FuzzerInjectionPoint(76);
                        }
FuzzerInjectionPoint(77);
                        const v96 = f91();
FuzzerInjectionPoint(78);
                        v96[5] = v96;
FuzzerInjectionPoint(79);
                        f91();
FuzzerInjectionPoint(80);
                        return f89;
FuzzerInjectionPoint(81);
                    }
FuzzerInjectionPoint(82);
                    f89();
FuzzerInjectionPoint(83);
                }
FuzzerInjectionPoint(84);
                const v99 = Math.imul();
FuzzerInjectionPoint(85);
                Math.cos(v99);
FuzzerInjectionPoint(86);
                const t26 = [536870888,-12,-4294967296];
FuzzerInjectionPoint(87);
                t26["10"] >>>= undefined;
FuzzerInjectionPoint(88);
                v79++;
FuzzerInjectionPoint(89);
                return v99;
FuzzerInjectionPoint(90);
            },

        };
FuzzerInjectionPoint(92);
    }
FuzzerInjectionPoint(93);
    ("undefined").fontcolor(f58());
FuzzerInjectionPoint(94);
    [-1000000.0];
FuzzerInjectionPoint(95);
    [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(96);
    f58();
FuzzerInjectionPoint(97);
    Int32Array.compactDisplay = v8;
FuzzerInjectionPoint(98);
    try {
FuzzerInjectionPoint(99);
        (6).toLocaleString("number", Int32Array);
FuzzerInjectionPoint(100);
    } catch(e118) {
FuzzerInjectionPoint(101);
    }
FuzzerInjectionPoint(102);
    try { new SharedArrayBuffer(268435440n); } catch (e) {}
FuzzerInjectionPoint(103);
    new SharedArrayBuffer(SharedArrayBuffer, SharedArrayBuffer);
FuzzerInjectionPoint(104);
    const v123 = {

        h: -6.781424361430924,

        0: -6.781424361430924,

        f: -1000.0,

        [374.85495346337325]: -6.781424361430924,

        h: -1000.0,

    };
FuzzerInjectionPoint(111);
}
FuzzerInjectionPoint(112);
f38();
FuzzerInjectionPoint(113);
f38();
FuzzerInjectionPoint(114);
%OptimizeMaglevOnNextCall(f38);
FuzzerInjectionPoint(115);
f38();