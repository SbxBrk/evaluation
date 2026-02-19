
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WeakMap();
FuzzerInjectionPoint(2);
class C6 extends WeakMap {

    static #h;

    static m(a8, a9, a10) {
FuzzerInjectionPoint(5);
        for (let i13 = 0, i14 = 10; i13 < i14; i13++, i14--) {
FuzzerInjectionPoint(6);
            try {
FuzzerInjectionPoint(7);
                v2.#h ||= -250119711n;
FuzzerInjectionPoint(8);
            } catch(e22) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a8;
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
try { C6.m(C6, v2, v2); } catch (e) {}
FuzzerInjectionPoint(15);
new C6();
FuzzerInjectionPoint(16);
const v25 = new C6();
FuzzerInjectionPoint(17);
try { v25.get(512n); } catch (e) {}
FuzzerInjectionPoint(18);
new C6();
FuzzerInjectionPoint(19);
65535n === 65535n;
FuzzerInjectionPoint(20);
function f32(a33, a34, a35) {
FuzzerInjectionPoint(21);
    a34 + a34;
FuzzerInjectionPoint(22);
    const v52 = {

        toString(a38, a39) {
FuzzerInjectionPoint(24);
            const v40 = this.g;
FuzzerInjectionPoint(25);
            let v41 = v40 ^ -9007199254740990n;
FuzzerInjectionPoint(26);
            v25.c >>= v41;
FuzzerInjectionPoint(27);
            Object.defineProperty(this, 9, { writable: true, value: v41 });
FuzzerInjectionPoint(28);
            v41 <<= v40;
FuzzerInjectionPoint(29);
            return 65535n;
FuzzerInjectionPoint(30);
        },

        [a33]: 65535n,

        __proto__: v25,

        o(a43, a44, a45) {
FuzzerInjectionPoint(34);
            delete this[65537];
FuzzerInjectionPoint(35);
            const v49 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0D,

                0x01, 0x60, 0x09, 0x7E, 0x7D, 0x7C, 0x7D, 0x7D, 0x7D, 0x7C,

                0x7E, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

                0x06, 0x01, 0x05, 0x06, 0x80, 0xA8, 0x0E, 0x0D, 0x03, 0x01,

                0x00, 0x00, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

                0x00, 0x0A, 0x01, 0x00,

            ])));
FuzzerInjectionPoint(43);
            v49.exports;
FuzzerInjectionPoint(44);
            const v51 = %WasmStruct();
FuzzerInjectionPoint(45);
            return C6;
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    return v52;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
const v54 = f32(65535n, 4294967297n, 65535n)?.constructor;
FuzzerInjectionPoint(51);
try { new v54(); } catch (e) {}
FuzzerInjectionPoint(52);
f32(65535n, -9007199254740990n, 65535n);
FuzzerInjectionPoint(53);
f32(512n, 65535n, 512n);
FuzzerInjectionPoint(54);
function f59() {
FuzzerInjectionPoint(55);
    function f60(a61) {
FuzzerInjectionPoint(56);
        return a61;
FuzzerInjectionPoint(57);
    }
FuzzerInjectionPoint(58);
    let v62 = f60.length;
FuzzerInjectionPoint(59);
    v62--;
FuzzerInjectionPoint(60);
    function f64(a65, a66, a67) {
FuzzerInjectionPoint(61);
        return a66;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    const v68 = Array(v62);
FuzzerInjectionPoint(64);
    class C69 {

        constructor(a71, a72) {
FuzzerInjectionPoint(66);
            v68["getUTCHours"]("getUTCHours", f64);
FuzzerInjectionPoint(67);
        }

    }
FuzzerInjectionPoint(69);
    return v62;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
f59();
FuzzerInjectionPoint(72);
f59();
FuzzerInjectionPoint(73);
%OptimizeMaglevOnNextCall(f59);
FuzzerInjectionPoint(74);
f59();