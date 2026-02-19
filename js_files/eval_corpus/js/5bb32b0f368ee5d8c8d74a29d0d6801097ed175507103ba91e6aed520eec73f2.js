
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
[13,-9223372036854775808];
FuzzerInjectionPoint(3);
const v2 = [536870888,-13,-1012919491,-1786667240,8,0,1575867089,2147483649,-9];
FuzzerInjectionPoint(4);
const v3 = [9223372036854775807,9,-128,-65536,129,-65535,52324,-4096];
FuzzerInjectionPoint(5);
const v6 = new Uint8ClampedArray(11);
FuzzerInjectionPoint(6);
new Uint16Array(54);
FuzzerInjectionPoint(7);
new Uint32Array(16);
FuzzerInjectionPoint(8);
[1000.0];
FuzzerInjectionPoint(9);
[1.084465235585249e+308,0.4944408932976059,2.2250738585072014e-308,-4.0,-1000000000.0,-536274.1156218234,1000000000000.0,0.3535149633616367,2.0];
FuzzerInjectionPoint(10);
3036 - 3036;
FuzzerInjectionPoint(11);
const v19 = new Int8Array(3036);
FuzzerInjectionPoint(12);
function f21(a22, a23, a24) {
FuzzerInjectionPoint(13);
    a22[1219];
FuzzerInjectionPoint(14);
    let v26 = -a23;
FuzzerInjectionPoint(15);
    v26--;
FuzzerInjectionPoint(16);
    const v28 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(17);
    const v29 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(18);
    const v30 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(19);
    try { v30.findLast(v30); } catch (e) {}
FuzzerInjectionPoint(20);
    const v32 = [v30,v29,v30];
FuzzerInjectionPoint(21);
    try { v32.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(22);
    [v29,v29,v32,v30,v32];
FuzzerInjectionPoint(23);
    function f36() {
FuzzerInjectionPoint(24);
        3 || 3;
FuzzerInjectionPoint(25);
        class C42 {

            #p(a44) {
FuzzerInjectionPoint(27);
                let v43 = this;
FuzzerInjectionPoint(28);
                "padEnd" ** "z";
FuzzerInjectionPoint(29);
                v43--;
FuzzerInjectionPoint(30);
                a44 % v43;
FuzzerInjectionPoint(31);
            }

        }
FuzzerInjectionPoint(33);
        const v52 = {

            15: -532849.2521237191,

            p(a50) {
FuzzerInjectionPoint(36);
                let v51;
FuzzerInjectionPoint(37);
                try { v51 = a50(1000000000.0); } catch (e) {}
FuzzerInjectionPoint(38);
                v51 = -532849.2521237191;
FuzzerInjectionPoint(39);
            },

        };
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    65535 << 65535;
FuzzerInjectionPoint(43);
    129 * 129;
FuzzerInjectionPoint(44);
    Int8Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(45);
    const v60 = new Int8Array(65535);
FuzzerInjectionPoint(46);
    v60[44696] = v60;
FuzzerInjectionPoint(47);
    const v62 = new Int8Array(257);
FuzzerInjectionPoint(48);
    v62[208];
FuzzerInjectionPoint(49);
    const v66 = new Uint32Array(16);
FuzzerInjectionPoint(50);
    v66[2418] &&= 65535;
FuzzerInjectionPoint(51);
    let v67;
FuzzerInjectionPoint(52);
    try {
FuzzerInjectionPoint(53);
    const t0 = 257;
FuzzerInjectionPoint(54);
    v67 = t0(129, 1409203643);
FuzzerInjectionPoint(55);
    } catch (e) {}
FuzzerInjectionPoint(56);
    v67 ?? v67;
FuzzerInjectionPoint(57);
    class C69 {

        static [65535] = v66;

        128;

        [257];

        [v28] = v67;

    }
FuzzerInjectionPoint(63);
    new C69();
FuzzerInjectionPoint(64);
    a22 & a22;
FuzzerInjectionPoint(65);
    const v75 = {

        ...f21,

        get f() {
FuzzerInjectionPoint(68);
            return 129;
FuzzerInjectionPoint(69);
        },

        68: Int8Array,

        f: v19,

        b: a22,

        h: a23,

        set c(a74) {
FuzzerInjectionPoint(75);
        },

        e: 10,

        a: v19,

    };
FuzzerInjectionPoint(79);
    return v75;
FuzzerInjectionPoint(80);
}
FuzzerInjectionPoint(81);
const v76 = f21(v19, f21, f21);
FuzzerInjectionPoint(82);
try { v76.h(10, f21, f21); } catch (e) {}
FuzzerInjectionPoint(83);
[-Infinity];
FuzzerInjectionPoint(84);
v6.byteOffset;
FuzzerInjectionPoint(85);
v2.length;
FuzzerInjectionPoint(86);
new Uint32Array(v76.e);
FuzzerInjectionPoint(87);
Math.trunc(-13375);
FuzzerInjectionPoint(88);
Math.atan2(-13375, v3);
FuzzerInjectionPoint(89);
String.fromCodePoint(65536);
FuzzerInjectionPoint(90);
const v95 = JSON.stringify(Array(17601));
FuzzerInjectionPoint(91);
function F97(a99, a100) {
FuzzerInjectionPoint(92);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(93);
    const v103 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(94);
}
FuzzerInjectionPoint(95);
function f104(a105) {
FuzzerInjectionPoint(96);
}
FuzzerInjectionPoint(97);
new F97();
FuzzerInjectionPoint(98);
function f107(a108) {
FuzzerInjectionPoint(99);
    try { BigInt64Array(f104, Uint16Array, v95); } catch (e) {}
FuzzerInjectionPoint(100);
}
FuzzerInjectionPoint(101);
f107();
FuzzerInjectionPoint(102);
f107();
FuzzerInjectionPoint(103);
%OptimizeFunctionOnNextCall(f107);
FuzzerInjectionPoint(104);
f107();
FuzzerInjectionPoint(105);
class C114 {

    m(a116) {
FuzzerInjectionPoint(107);
    }

    static set h(a118) {
FuzzerInjectionPoint(109);
        const v119 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(115);
        function f120() {
FuzzerInjectionPoint(116);
        }
FuzzerInjectionPoint(117);
        function f121() {
FuzzerInjectionPoint(118);
        }
FuzzerInjectionPoint(119);
        function f122(a123, a124, a125, a126) {
FuzzerInjectionPoint(120);
            const v127 = {};
FuzzerInjectionPoint(121);
        }
FuzzerInjectionPoint(122);
        /W/dsgi;
FuzzerInjectionPoint(123);
        const v129 = {};
FuzzerInjectionPoint(124);
        const v133 = {

            [-4294967295](a132) {
FuzzerInjectionPoint(126);
            },

        };
FuzzerInjectionPoint(128);
    }

}
FuzzerInjectionPoint(130);
function f134() {
FuzzerInjectionPoint(131);
}
FuzzerInjectionPoint(132);
class C135 extends f134 {

}
FuzzerInjectionPoint(134);
const v138 = {

    get f() {
FuzzerInjectionPoint(136);
        class C137 {

        }
FuzzerInjectionPoint(138);
        C137.d = C137;
FuzzerInjectionPoint(139);
    },

};
FuzzerInjectionPoint(141);
const v139 = {};
FuzzerInjectionPoint(142);
class C140 {

    constructor(a142, a143) {
FuzzerInjectionPoint(144);
        gc({ type: "minor" });
FuzzerInjectionPoint(145);
    }

    valueOf(a149, a150) {
FuzzerInjectionPoint(147);
    }

    #m(a153) {
FuzzerInjectionPoint(149);
    }

}
FuzzerInjectionPoint(151);
new C140();
FuzzerInjectionPoint(152);
const v155 = {};