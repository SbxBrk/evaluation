
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    v2.unshift(4096n);
FuzzerInjectionPoint(4);
    const v4 = v2[1];
FuzzerInjectionPoint(5);
    v4 - v4;
FuzzerInjectionPoint(6);
    function F6() {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f8(a9) {
FuzzerInjectionPoint(10);
        return F6;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v10 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(13);
    v10[Symbol.toPrimitive] = f8;
FuzzerInjectionPoint(14);
    const v13 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(15);
    const v14 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(16);
    function f15() {
FuzzerInjectionPoint(17);
        return f8;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f16(a17) {
FuzzerInjectionPoint(20);
        return a17;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    Object.defineProperty(v14, "g", { configurable: true, get: f15, set: f16 });
FuzzerInjectionPoint(23);
    const v28 = {

        m(a19, a20, a21) {
FuzzerInjectionPoint(25);
            const t0 = a20.g;
FuzzerInjectionPoint(26);
            new t0(v14);
FuzzerInjectionPoint(27);
            function f24() {
FuzzerInjectionPoint(28);
                return f15;
FuzzerInjectionPoint(29);
            }
FuzzerInjectionPoint(30);
            function f25(a26) {
FuzzerInjectionPoint(31);
                return f1;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            Object.defineProperty(a20, "g", { enumerable: true, get: f24, set: f25 });
FuzzerInjectionPoint(34);
            return a21(v10);
FuzzerInjectionPoint(35);
        },

    };
FuzzerInjectionPoint(37);
    function f29(a30) {
FuzzerInjectionPoint(38);
        const v31 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(44);
        v31.exports;
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
    f29();
FuzzerInjectionPoint(47);
    f29();
FuzzerInjectionPoint(48);
    try { v28.m(v13, v14); } catch (e) {}
FuzzerInjectionPoint(49);
    v4 % v4;
FuzzerInjectionPoint(50);
    return f8;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f1();
FuzzerInjectionPoint(53);
f1();
FuzzerInjectionPoint(54);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(55);
f1();