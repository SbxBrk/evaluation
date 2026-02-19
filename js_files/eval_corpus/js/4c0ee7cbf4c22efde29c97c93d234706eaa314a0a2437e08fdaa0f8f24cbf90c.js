
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v13 = {

        g: "function",

        ..."function",

        get a() {
FuzzerInjectionPoint(6);
            const v5 = this.__proto__;
FuzzerInjectionPoint(7);
            v5 % super[v5];
FuzzerInjectionPoint(8);
            const f = this;
FuzzerInjectionPoint(9);
            return "object";
FuzzerInjectionPoint(10);
            const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x06, 0x01, 0x7E, 0x00, 0x42, 0x0A, 0x0B, 0x07, 0x07,

                0x01, 0x03, 0x77, 0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00,

                0x0A, 0x01, 0x00,

            ])));
FuzzerInjectionPoint(17);
            super.keyFor();
FuzzerInjectionPoint(18);
            return f;
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    return v13;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
const v17 = Date.UTC;
FuzzerInjectionPoint(26);
let v18;
FuzzerInjectionPoint(27);
try { v18 = v17(); } catch (e) {}
FuzzerInjectionPoint(28);
function f19() {
FuzzerInjectionPoint(29);
    const v21 = ([536870912,4])[1];
FuzzerInjectionPoint(30);
    v18 * (v21 | v21);
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
function f27() {
FuzzerInjectionPoint(33);
    const v28 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(34);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(35);
        v29++;
FuzzerInjectionPoint(36);
        v29 & v29;
FuzzerInjectionPoint(37);
        const v32 = v28[v29];
FuzzerInjectionPoint(38);
        const v33 = v32 * v32;
FuzzerInjectionPoint(39);
        const v34 = v32 != v32;
FuzzerInjectionPoint(40);
        v34 || v34;
FuzzerInjectionPoint(41);
        function F36() {
FuzzerInjectionPoint(42);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(43);
        }
FuzzerInjectionPoint(44);
        function f38() {
FuzzerInjectionPoint(45);
        }
FuzzerInjectionPoint(46);
        Symbol.for(Symbol);
FuzzerInjectionPoint(47);
        F36[Symbol] = f38;
FuzzerInjectionPoint(48);
        const v41 = new F36();
FuzzerInjectionPoint(49);
        Symbol.iterator = Symbol;
FuzzerInjectionPoint(50);
        Symbol.description;
FuzzerInjectionPoint(51);
        Symbol.for();
FuzzerInjectionPoint(52);
        v41[Symbol] = Symbol;
FuzzerInjectionPoint(53);
        class C44 {

            constructor(a46) {
FuzzerInjectionPoint(55);
                try { new F36(...a46, v41); } catch (e) {}
FuzzerInjectionPoint(56);
            }

        }
FuzzerInjectionPoint(58);
        const v48 = new C44(v41);
FuzzerInjectionPoint(59);
        const t63 = v48?.constructor;
FuzzerInjectionPoint(60);
        new t63(Symbol);
FuzzerInjectionPoint(61);
        new C44(v28);
FuzzerInjectionPoint(62);
        const v52 = new C44();
FuzzerInjectionPoint(63);
        function f53(a54, a55) {
FuzzerInjectionPoint(64);
            const t68 = a54.constructor;
FuzzerInjectionPoint(65);
            new t68(f53);
FuzzerInjectionPoint(66);
            const v59 = {

                a: v28,

                f: v33,

                get f() {
FuzzerInjectionPoint(70);
                },

            };
FuzzerInjectionPoint(72);
            return v59;
FuzzerInjectionPoint(73);
        }
FuzzerInjectionPoint(74);
        f53(v52);
FuzzerInjectionPoint(75);
        f53(F36).a;
FuzzerInjectionPoint(76);
        f53(F36).a;
FuzzerInjectionPoint(77);
        const v67 = new Uint8Array(16);
FuzzerInjectionPoint(78);
        v67.lastIndexOf();
FuzzerInjectionPoint(79);
    }
FuzzerInjectionPoint(80);
    return f27;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
f27();
FuzzerInjectionPoint(83);
f27();
FuzzerInjectionPoint(84);
%OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(85);
f27();