
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        ..."45XR9",

        h: 49229,

        set d(a5) {
FuzzerInjectionPoint(6);
            switch (49229) {

                case this:
FuzzerInjectionPoint(8);
                    super.d;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        },

        c: "45XR9",

        ..."45XR9",

        ["45XR9"]: "45XR9",

    };
FuzzerInjectionPoint(15);
    return v7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v8 = f0();
FuzzerInjectionPoint(18);
const v9 = f0();
FuzzerInjectionPoint(19);
const v10 = f0();
FuzzerInjectionPoint(20);
function F11(a13, a14) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    this.g = a13;
FuzzerInjectionPoint(23);
    this.h = a13;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v15 = new F11(v9, v10);
FuzzerInjectionPoint(26);
new F11(v15, v10);
FuzzerInjectionPoint(27);
new F11(v8, v9);
FuzzerInjectionPoint(28);
new BigUint64Array(3);
FuzzerInjectionPoint(29);
new Uint8Array(255);
FuzzerInjectionPoint(30);
let v28 = new Uint16Array(6);
FuzzerInjectionPoint(31);
new Int32Array(1024);
FuzzerInjectionPoint(32);
const v38 = BigInt64Array?.valueOf;
FuzzerInjectionPoint(33);
try { new v38(); } catch (e) {}
FuzzerInjectionPoint(34);
new BigInt64Array(129);
FuzzerInjectionPoint(35);
new Uint8Array(512);
FuzzerInjectionPoint(36);
Uint16Array.length;
FuzzerInjectionPoint(37);
new Uint16Array(3654);
FuzzerInjectionPoint(38);
6 >> 6;
FuzzerInjectionPoint(39);
const v51 = new Float32Array(6);
FuzzerInjectionPoint(40);
try { v51.map(v51); } catch (e) {}
FuzzerInjectionPoint(41);
v28 >>= v28;
FuzzerInjectionPoint(42);
const v53 = %WasmArray();
FuzzerInjectionPoint(43);
268435456 % f0;
FuzzerInjectionPoint(44);
[-2,9223372036854775807,268435439,1073741823,-3,-4294967295,9223372036854775807,-65535];
FuzzerInjectionPoint(45);
[15,1073741824,25704,1419266459,-1018024290,10000];
FuzzerInjectionPoint(46);
[1155046473,536870889,129,2141017054];
FuzzerInjectionPoint(47);
new Int16Array(3847);
FuzzerInjectionPoint(48);
const v61 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(49);
v61[9] = v61;
FuzzerInjectionPoint(50);
const v62 = [-16787,-1098236850];
FuzzerInjectionPoint(51);
const v63 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(52);
function F64(a66, a67) {
FuzzerInjectionPoint(53);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
    try { a66.toString(); } catch (e) {}
FuzzerInjectionPoint(55);
    try { a67.unshift(v62); } catch (e) {}
FuzzerInjectionPoint(56);
    this.f = a66;
FuzzerInjectionPoint(57);
    this.g = a66;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
new F64(v62, v61);
FuzzerInjectionPoint(60);
new F64(v61, v61);
FuzzerInjectionPoint(61);
const v72 = new F64(v61, v61);
FuzzerInjectionPoint(62);
1e-15 + 1e-15;
FuzzerInjectionPoint(63);
const t61 = 0.7445986454425726;
FuzzerInjectionPoint(64);
t61[2] = 8;
FuzzerInjectionPoint(65);
try {
FuzzerInjectionPoint(66);
    new F64(Float32Array, 6);
FuzzerInjectionPoint(67);
} catch(e78) {
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
0.7445986454425726 >> 0.7445986454425726;
FuzzerInjectionPoint(70);
([v72,v62,[v61,1e-15,0.7445986454425726,v62,-207.33561035990272],-207.33561035990272,v63])[4];
FuzzerInjectionPoint(71);
[-207.33561035990272,v62];
FuzzerInjectionPoint(72);
const v87 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(80);
try { v87.constructor(6); } catch (e) {}
FuzzerInjectionPoint(81);
v87.exports;
FuzzerInjectionPoint(82);
gc();