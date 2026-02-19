
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array();
FuzzerInjectionPoint(2);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(8);
let v6 = 459;
FuzzerInjectionPoint(9);
v6++;
FuzzerInjectionPoint(10);
const v8 = new Uint8Array();
FuzzerInjectionPoint(11);
v8[4];
FuzzerInjectionPoint(12);
new Uint32Array();
FuzzerInjectionPoint(13);
const v13 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(14);
/s(?:a+)+7a{0,1}?/mudsg;
FuzzerInjectionPoint(15);
const v15 = /(?=a){9,10}aH0a(?!bbb|bb)cSe90/gi;
FuzzerInjectionPoint(16);
try { v15.compile(); } catch (e) {}
FuzzerInjectionPoint(17);
const v17 = /SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(18);
v17.dotAll;
FuzzerInjectionPoint(19);
function f20() {
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
try { new Float32Array(v17); } catch (e) {}
FuzzerInjectionPoint(22);
new Float32Array();
FuzzerInjectionPoint(23);
const v27 = new Int16Array();
FuzzerInjectionPoint(24);
const v29 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(25);
try { v29.toString(); } catch (e) {}
FuzzerInjectionPoint(26);
[];
FuzzerInjectionPoint(27);
const v32 = [];
FuzzerInjectionPoint(28);
try { v32.flat(); } catch (e) {}
FuzzerInjectionPoint(29);
v32[10] = [-26408];
FuzzerInjectionPoint(30);
try { new Uint16Array(v27, f20, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(31);
try {
FuzzerInjectionPoint(32);
    class C38 {

        static {
FuzzerInjectionPoint(34);
            super.f = this;
FuzzerInjectionPoint(35);
        }

    }
FuzzerInjectionPoint(37);
} finally {
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v40 = Array();
FuzzerInjectionPoint(40);
const v44 = new Uint32Array();
FuzzerInjectionPoint(41);
function f48() {
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f48();
FuzzerInjectionPoint(44);
let v50 = new BigInt64Array(2455);
FuzzerInjectionPoint(45);
function f51() {
FuzzerInjectionPoint(46);
    function f53(a54) {
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    try { v40(256); } catch (e) {}
FuzzerInjectionPoint(49);
    const v57 = new Uint8ClampedArray();
FuzzerInjectionPoint(50);
    v57.subarray();
FuzzerInjectionPoint(51);
    f53(-163530867);
FuzzerInjectionPoint(52);
    return v44;
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v60 = f51.call;
FuzzerInjectionPoint(55);
try { new v60(v2); } catch (e) {}
FuzzerInjectionPoint(56);
function f62(a63, a64, a65, a66) {
FuzzerInjectionPoint(57);
    class C67 {

    }
FuzzerInjectionPoint(59);
    class C68 extends C67 {

    }
FuzzerInjectionPoint(61);
    const v77 = {

        get g() {
FuzzerInjectionPoint(63);
            const v72 = Array(v13);
FuzzerInjectionPoint(64);
            v72.e = v72;
FuzzerInjectionPoint(65);
            function f73(a74, a75) {
FuzzerInjectionPoint(66);
                return {};
FuzzerInjectionPoint(67);
            }
FuzzerInjectionPoint(68);
        },

    };
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
function f78() {
FuzzerInjectionPoint(72);
}
FuzzerInjectionPoint(73);
const v80 = f51();
FuzzerInjectionPoint(74);
f51();
FuzzerInjectionPoint(75);
function f82(a83) {
FuzzerInjectionPoint(76);
    const v84 = {};
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
%OptimizeMaglevOnNextCall(f51);
FuzzerInjectionPoint(79);
let v85 = f51();
FuzzerInjectionPoint(80);
[v50,v85,...BigInt64Array] = v80;
FuzzerInjectionPoint(81);
new Date();