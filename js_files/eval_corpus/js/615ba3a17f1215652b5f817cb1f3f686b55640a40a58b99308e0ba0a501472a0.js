
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date[Symbol.toPrimitive] = Date;
FuzzerInjectionPoint(2);
const v3 = new Date();
FuzzerInjectionPoint(3);
v3.toString = Symbol;
FuzzerInjectionPoint(4);
class C4 {

    static {
FuzzerInjectionPoint(6);
        super[this] = Date;
FuzzerInjectionPoint(7);
        const v6 = Date(this);
FuzzerInjectionPoint(8);
        const v7 = %WasmStruct();
FuzzerInjectionPoint(9);
        super[v6] = v7;
FuzzerInjectionPoint(10);
    }

    static [Date] = v3;

    #f = Date;

    1 = v3;

    [v3] = Date;

}
FuzzerInjectionPoint(16);
new C4();
FuzzerInjectionPoint(17);
new C4();
FuzzerInjectionPoint(18);
const v10 = new C4();
FuzzerInjectionPoint(19);
v10 >>> -14;
FuzzerInjectionPoint(20);
v10 ^ -14;
FuzzerInjectionPoint(21);
Math.cbrt(2147483647);
FuzzerInjectionPoint(22);
new Float64Array(5);
FuzzerInjectionPoint(23);
const v22 = new Float32Array(512);
FuzzerInjectionPoint(24);
new Uint8Array(257);
FuzzerInjectionPoint(25);
function f26() {
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v27 = [f26,f26,f26];
FuzzerInjectionPoint(28);
const v28 = [f26,f26];
FuzzerInjectionPoint(29);
[v28,v28,v28,v28];
FuzzerInjectionPoint(30);
const v33 = [f26];
FuzzerInjectionPoint(31);
const v35 = [f26,[v33,0.16549409324277375,0.16549409324277375,v33],v27];
FuzzerInjectionPoint(32);
let v39 = 9;
FuzzerInjectionPoint(33);
v35[257];
FuzzerInjectionPoint(34);
[] = v22;
FuzzerInjectionPoint(35);
new Float64Array(v39);
FuzzerInjectionPoint(36);
new BigUint64Array(128);
FuzzerInjectionPoint(37);
let v49 = 459;
FuzzerInjectionPoint(38);
v39 <<= 6232;
FuzzerInjectionPoint(39);
const v54 = new BigUint64Array(v49);
FuzzerInjectionPoint(40);
try { Array.from(v54); } catch (e) {}
FuzzerInjectionPoint(41);
const v58 = new Array(8);
FuzzerInjectionPoint(42);
let v60 = 9007199254740992;
FuzzerInjectionPoint(43);
!556.780688851456;
FuzzerInjectionPoint(44);
Math.abs(v49++);
FuzzerInjectionPoint(45);
++v60;
FuzzerInjectionPoint(46);
try { v58.findIndex(v58); } catch (e) {}
FuzzerInjectionPoint(47);
const v71 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x06, 0x01,

    0x01, 0x06, 0xEC, 0xA3, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01,

    0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(53);
class C72 {

}
FuzzerInjectionPoint(55);
C72.name = C72;
FuzzerInjectionPoint(56);
const v73 = C72.__proto__;
FuzzerInjectionPoint(57);
Object.defineProperty(v73, "d", { value: Array });
FuzzerInjectionPoint(58);
v73.d = v73;
FuzzerInjectionPoint(59);
v73();
FuzzerInjectionPoint(60);
new Map();
FuzzerInjectionPoint(61);
const t65 = "-9223372036854775807";
FuzzerInjectionPoint(62);
t65[v54] = v39;
FuzzerInjectionPoint(63);
try { C72.keyFor(8, v39, Array, v39); } catch (e) {}
FuzzerInjectionPoint(64);
const v81 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(65);
v81.flavor = Array;
FuzzerInjectionPoint(66);
gc(v81);