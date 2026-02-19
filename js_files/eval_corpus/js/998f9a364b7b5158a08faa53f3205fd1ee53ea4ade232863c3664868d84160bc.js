
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v11 = {

        get f() {
FuzzerInjectionPoint(4);
            function F5(a7) {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
                this.e = this;
FuzzerInjectionPoint(7);
                this.d = 255;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            new F5(this);
FuzzerInjectionPoint(10);
            new F5(4294967296);
FuzzerInjectionPoint(11);
            new F5(this);
FuzzerInjectionPoint(12);
            return 255;
FuzzerInjectionPoint(13);
        },

        ..."gJXh",

        d: 4294967296,

    };
FuzzerInjectionPoint(17);
    return v11;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v12 = f0();
FuzzerInjectionPoint(20);
const v13 = [f0,f0,f0,f0];
FuzzerInjectionPoint(21);
const v14 = [f0,f0,f0];
FuzzerInjectionPoint(22);
const v15 = [f0,v12,v12,v14,v13];
FuzzerInjectionPoint(23);
f0[f0] = v14 << v15;
FuzzerInjectionPoint(24);
f0 &= f0;
FuzzerInjectionPoint(25);
let v17 = WebAssembly.JSTag;
FuzzerInjectionPoint(26);
Object.defineProperty(v12, "f", { configurable: true, value: f0 });
FuzzerInjectionPoint(27);
function f18(a19, a20, a21) {
FuzzerInjectionPoint(28);
    const v35 = {

        [v15](a23, a24) {
FuzzerInjectionPoint(30);
            const v25 = %WasmArray();
FuzzerInjectionPoint(31);
            new Uint32Array();
FuzzerInjectionPoint(32);
            new Uint8Array(428);
FuzzerInjectionPoint(33);
            BigInt64Array(7);
FuzzerInjectionPoint(34);
            return this;
FuzzerInjectionPoint(35);
        },

        a: a21,

    };
FuzzerInjectionPoint(38);
    function f36() {
FuzzerInjectionPoint(39);
        function f37() {
FuzzerInjectionPoint(40);
            const v76 = {

                a: -65536,

                get f() {
FuzzerInjectionPoint(43);
                    const v43 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                        0x06, 0x0D, 0x01, 0x7C, 0x01, 0x44, 0x00, 0x00, 0x00, 0x00,

                        0x00, 0x00, 0xB0, 0x3C, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

                        0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

                    ])));
FuzzerInjectionPoint(50);
                    v43.exports;
FuzzerInjectionPoint(51);
                },

                3: "flags",

                ["flags"](a49, a50, a51, a52) {
FuzzerInjectionPoint(54);
                    delete v17[a52];
FuzzerInjectionPoint(55);
                    try { a21.toString(f36, a49, v35); } catch (e) {}
FuzzerInjectionPoint(56);
                },

                __proto__: "flags",

                n(a59, a60) {
FuzzerInjectionPoint(59);
                    const v61 = /[\cZ]?/udgiy;
FuzzerInjectionPoint(60);
                    const v62 = { ...v61 };
FuzzerInjectionPoint(61);
                    let v63;
FuzzerInjectionPoint(62);
                    try { v63 = a59("flags"); } catch (e) {}
FuzzerInjectionPoint(63);
                    try { v63["match"](a60, v63, -2.1371930157711298e+307, -2.1371930157711298e+307, a60); } catch (e) {}
FuzzerInjectionPoint(64);
                    super[v63] = this;
FuzzerInjectionPoint(65);
                    const v68 = { maxByteLength: 268435441 };
FuzzerInjectionPoint(66);
                    class C71 {

                    }
FuzzerInjectionPoint(68);
                    new C71(-9007199254740992n);
FuzzerInjectionPoint(69);
                    const v73 = SharedArrayBuffer(9, v68);
FuzzerInjectionPoint(70);
                    new BigUint64Array();
FuzzerInjectionPoint(71);
                    return v73;
FuzzerInjectionPoint(72);
                },

            };
FuzzerInjectionPoint(74);
            return v76;
FuzzerInjectionPoint(75);
        }
FuzzerInjectionPoint(76);
        const v77 = f37();
FuzzerInjectionPoint(77);
        f37();
FuzzerInjectionPoint(78);
        f37();
FuzzerInjectionPoint(79);
        v77[1] = v77;
FuzzerInjectionPoint(80);
        const v83 = ([-865879.4747004735]).fill.call(4294967296);
FuzzerInjectionPoint(81);
        try { v83.toFixed(v83); } catch (e) {}
FuzzerInjectionPoint(82);
        new Uint16Array();
FuzzerInjectionPoint(83);
        new BigUint64Array(5);
FuzzerInjectionPoint(84);
        new Float32Array(640);
FuzzerInjectionPoint(85);
        /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(86);
        new Float32Array();
FuzzerInjectionPoint(87);
        try { Uint8Array(Uint8Array, Uint8Array); } catch (e) {}
FuzzerInjectionPoint(88);
        /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(89);
        const t92 = Array();
FuzzerInjectionPoint(90);
        t92[1949] = Float32Array;
FuzzerInjectionPoint(91);
        new BigUint64Array();
FuzzerInjectionPoint(92);
        let v104 = 256;
FuzzerInjectionPoint(93);
        const v107 = new Uint32Array(3127);
FuzzerInjectionPoint(94);
        function f109() {
FuzzerInjectionPoint(95);
            const v111 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(96);
            for (let v112 = 0; v112 < 5; v112++) {
FuzzerInjectionPoint(97);
                [v111[v112]];
FuzzerInjectionPoint(98);
            }
FuzzerInjectionPoint(99);
            return v107;
FuzzerInjectionPoint(100);
        }
FuzzerInjectionPoint(101);
        class C118 {

        }
FuzzerInjectionPoint(103);
        class C119 {

        }
FuzzerInjectionPoint(105);
        class C120 {

        }
FuzzerInjectionPoint(107);
        const v121 = f109();
FuzzerInjectionPoint(108);
        %OptimizeMaglevOnNextCall(f109);
FuzzerInjectionPoint(109);
        let v122 = f109();
FuzzerInjectionPoint(110);
        [v104,v122,...BigInt64Array] = v121;
FuzzerInjectionPoint(111);
        return Math.log2([536870912,4] >> 45324);
FuzzerInjectionPoint(112);
    }
FuzzerInjectionPoint(113);
    f36();
FuzzerInjectionPoint(114);
    f36();
FuzzerInjectionPoint(115);
    %OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(116);
    f36();
FuzzerInjectionPoint(117);
    return v35;
FuzzerInjectionPoint(118);
}
FuzzerInjectionPoint(119);
f18(v12, v12, f0);
FuzzerInjectionPoint(120);
f18(v12, f0, v12);
FuzzerInjectionPoint(121);
class C139 extends Date {

}
FuzzerInjectionPoint(123);
C139.UTC(Date, "function", WeakSet, C139, "function", "function");