
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -4294967295;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const v5 = a4 ?? a4;
FuzzerInjectionPoint(5);
    const v14 = {

        set a(a7) {
FuzzerInjectionPoint(7);
        },

        toString(a9, a10) {
FuzzerInjectionPoint(9);
            this.d = this;
FuzzerInjectionPoint(10);
            return v5;
FuzzerInjectionPoint(11);
        },

        [v1](a12) {
FuzzerInjectionPoint(13);
        },

        get b() {
FuzzerInjectionPoint(15);
            return this;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v14.f = v14;
FuzzerInjectionPoint(19);
    Object.defineProperty(v14, "f", { configurable: true, value: a4 });
FuzzerInjectionPoint(20);
    try { v14.toString(); } catch (e) {}
FuzzerInjectionPoint(21);
    const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(27);
    function f17() {
FuzzerInjectionPoint(28);
        return v5;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f17.length;
FuzzerInjectionPoint(31);
    function f19(a20) {
FuzzerInjectionPoint(32);
        f19.length = f19;
FuzzerInjectionPoint(33);
        return f19;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    Object.defineProperty(v14, 65536, { enumerable: true, get: f17, set: f19 });
FuzzerInjectionPoint(36);
    v14.f = v14;
FuzzerInjectionPoint(37);
    class C21 {

        static {
FuzzerInjectionPoint(39);
            function f23() {
FuzzerInjectionPoint(40);
                return f23;
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            function f24(a25) {
FuzzerInjectionPoint(43);
                /[abc+]/dvi;
FuzzerInjectionPoint(44);
                return f23;
FuzzerInjectionPoint(45);
            }
FuzzerInjectionPoint(46);
            Object.defineProperty(this, -2, { enumerable: true, get: f23, set: f24 });
FuzzerInjectionPoint(47);
        }

    }
FuzzerInjectionPoint(49);
    new C21();
FuzzerInjectionPoint(50);
    let v28;
FuzzerInjectionPoint(51);
    try { v28 = new C21(); } catch (e) {}
FuzzerInjectionPoint(52);
    const t55 = v28?.constructor;
FuzzerInjectionPoint(53);
    new t55();
FuzzerInjectionPoint(54);
    function f31(a32, a33) {
FuzzerInjectionPoint(55);
        return v5;
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    v28.constructor = f31;
FuzzerInjectionPoint(58);
    try { v28.constructor(); } catch (e) {}
FuzzerInjectionPoint(59);
    const v35 = v28?.constructor;
FuzzerInjectionPoint(60);
    v35.prototype;
FuzzerInjectionPoint(61);
    const t63 = v35?.constructor;
FuzzerInjectionPoint(62);
    const v38 = new t63();
FuzzerInjectionPoint(63);
    v38.call(v5);
FuzzerInjectionPoint(64);
    let v40;
FuzzerInjectionPoint(65);
    try { v40 = new v35(); } catch (e) {}
FuzzerInjectionPoint(66);
    function f41(a42) {
FuzzerInjectionPoint(67);
        C21[a42];
FuzzerInjectionPoint(68);
        return a42;
FuzzerInjectionPoint(69);
    }
FuzzerInjectionPoint(70);
    v40.constructor = f41;
FuzzerInjectionPoint(71);
    const t74 = v40?.constructor;
FuzzerInjectionPoint(72);
    t74(f41);
FuzzerInjectionPoint(73);
    const v46 = new Map();
FuzzerInjectionPoint(74);
    const v47 = v46.set();
FuzzerInjectionPoint(75);
    v47.g = v47;
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
f3(f3());
FuzzerInjectionPoint(78);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(79);
f3();