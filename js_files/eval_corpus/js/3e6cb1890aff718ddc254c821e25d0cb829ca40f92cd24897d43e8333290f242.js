
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(8);
FuzzerInjectionPoint(2);
5 >> 5;
FuzzerInjectionPoint(3);
BigUint64Array.g = 8;
FuzzerInjectionPoint(4);
const v6 = new BigUint64Array(5);
FuzzerInjectionPoint(5);
function f7(a8, a9) {
FuzzerInjectionPoint(6);
    let v10 = new WebAssembly.Global({ value: "i32", mutable: false }, -2038620981);
FuzzerInjectionPoint(7);
    v10.valueOf(v10, v10);
FuzzerInjectionPoint(8);
    return a9;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v6.valueOf = f7;
FuzzerInjectionPoint(11);
v6[4];
FuzzerInjectionPoint(12);
~67;
FuzzerInjectionPoint(13);
const v16 = new Uint8ClampedArray(67);
FuzzerInjectionPoint(14);
try { v16.find(v6); } catch (e) {}
FuzzerInjectionPoint(15);
const v18 = [v6,Uint8ClampedArray,8];
FuzzerInjectionPoint(16);
v18.toString = f7;
FuzzerInjectionPoint(17);
v18[2] = v18;
FuzzerInjectionPoint(18);
try { Int16Array.toReversed(); } catch (e) {}
FuzzerInjectionPoint(19);
const v20 = [Int16Array,BigUint64Array,BigUint64Array];
FuzzerInjectionPoint(20);
class C21 {

    static f;

    static #o(a23, a24) {
FuzzerInjectionPoint(23);
        let v25 = -4294967296;
FuzzerInjectionPoint(24);
        v20 && --v25;
FuzzerInjectionPoint(25);
        !v25;
FuzzerInjectionPoint(26);
        return Int16Array;
FuzzerInjectionPoint(27);
    }

    static #g;

    static b;

    static c;

    static #h = v20;

}
FuzzerInjectionPoint(33);
function f29(a30, a31) {
FuzzerInjectionPoint(34);
    const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x16,

        0x03, 0x60, 0x0A, 0x7D, 0x7C, 0x7E, 0x7F, 0x7D, 0x7C, 0x7E,

        0x7F, 0x7C, 0x7E, 0x00, 0x60, 0x02, 0x7F, 0x7E, 0x00, 0x60,

        0x00, 0x00, 0x03, 0x01, 0x00, 0x04, 0x07, 0x02, 0x70, 0x00,

        0x0A, 0x70, 0x00, 0x0A, 0x05, 0x01, 0x00, 0x0D, 0x09, 0x04,

        0x00, 0x00, 0x00, 0x01, 0x00, 0x02, 0x00, 0x02, 0x06, 0x0B,

        0x02, 0x7F, 0x01, 0x41, 0x08, 0x0B, 0x7F, 0x01, 0x41, 0x08,

        0x0B, 0x07, 0x19, 0x04, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00,

        0x03, 0x77, 0x67, 0x31, 0x03, 0x01, 0x03, 0x77, 0x74, 0x30,

        0x01, 0x00, 0x03, 0x77, 0x74, 0x31, 0x01, 0x01, 0x09, 0x01,

        0x00, 0x0A, 0x01, 0x00,

    ])));
FuzzerInjectionPoint(47);
    return Int16Array;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
C21.constructor = f29;
FuzzerInjectionPoint(50);
const v41 = C21?.constructor;
FuzzerInjectionPoint(51);
try { new v41(8); } catch (e) {}
FuzzerInjectionPoint(52);
C21.prototype = C21;
FuzzerInjectionPoint(53);
new C21();
FuzzerInjectionPoint(54);
const v44 = new C21();
FuzzerInjectionPoint(55);
v44.constructor = f29;
FuzzerInjectionPoint(56);
const v45 = v44?.constructor;
FuzzerInjectionPoint(57);
try { new v45(); } catch (e) {}
FuzzerInjectionPoint(58);
let v47;
FuzzerInjectionPoint(59);
try { v47 = v44.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(60);
const v48 = new C21();
FuzzerInjectionPoint(61);
const v49 = v48?.constructor;
FuzzerInjectionPoint(62);
try { new v49(); } catch (e) {}
FuzzerInjectionPoint(63);
const v51 = v48?.__defineGetter__;
FuzzerInjectionPoint(64);
v51.toString = f29;
FuzzerInjectionPoint(65);
const v52 = v51?.constructor;
FuzzerInjectionPoint(66);
try { new v52(v51); } catch (e) {}
FuzzerInjectionPoint(67);
let v54;
FuzzerInjectionPoint(68);
try { v54 = new v51(Int16Array, C21); } catch (e) {}
FuzzerInjectionPoint(69);
v54 ?? v54;
FuzzerInjectionPoint(70);
try { new Uint16Array(v18, v20, Int16Array); } catch (e) {}
FuzzerInjectionPoint(71);
-9007199254740990 + -9007199254740990;
FuzzerInjectionPoint(72);
try { Math.tan(67); } catch (e) {}
FuzzerInjectionPoint(73);
-0.0 >> -0.0;
FuzzerInjectionPoint(74);
try { new BigUint64Array(v47, v16, Int16Array); } catch (e) {}
FuzzerInjectionPoint(75);
BigUint64Array.g = BigUint64Array;
FuzzerInjectionPoint(76);
new BigUint64Array(128);
FuzzerInjectionPoint(77);
~4;
FuzzerInjectionPoint(78);
Int16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(79);
const v70 = new Int16Array(4);
FuzzerInjectionPoint(80);
v70[1];
FuzzerInjectionPoint(81);
v70.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(82);
64 != 64;
FuzzerInjectionPoint(83);
new Float64Array(64);
FuzzerInjectionPoint(84);
Math.exp(-0.0);
FuzzerInjectionPoint(85);
!-0.0;