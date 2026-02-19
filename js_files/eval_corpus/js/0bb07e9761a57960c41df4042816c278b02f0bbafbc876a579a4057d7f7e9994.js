
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3, a4) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            this.cosh(-1976615911, F0, a4);
FuzzerInjectionPoint(6);
        } catch(e7) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return this;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v9 = Symbol.iterator;
FuzzerInjectionPoint(11);
    Symbol.for(v9.description);
FuzzerInjectionPoint(12);
    this[v9] = f2;
FuzzerInjectionPoint(13);
    this.e = -120723891;
FuzzerInjectionPoint(14);
    this.f = -120723891;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);
const v15 = new F0();
FuzzerInjectionPoint(18);
function f16() {
FuzzerInjectionPoint(19);
    Number.isNaN(Date.parse("a"));
FuzzerInjectionPoint(20);
    return F0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v23 = Symbol.iterator;
FuzzerInjectionPoint(23);
Symbol.for(v23.description);
FuzzerInjectionPoint(24);
v15[v23] = f16;
FuzzerInjectionPoint(25);
const v27 = new F0();
FuzzerInjectionPoint(26);
Symbol.iterator = Symbol;
FuzzerInjectionPoint(27);
const v29 = Symbol.iterator;
FuzzerInjectionPoint(28);
Symbol.for(v29.description);
FuzzerInjectionPoint(29);
v27[v29] = Symbol;
FuzzerInjectionPoint(30);
class C33 {

    constructor(a35) {
FuzzerInjectionPoint(32);
        try { new F0(...a35, v27, F0, this); } catch (e) {}
FuzzerInjectionPoint(33);
        Symbol.e = Symbol;
FuzzerInjectionPoint(34);
        const v38 = Symbol.iterator;
FuzzerInjectionPoint(35);
        const v47 = {

            [v38]() {
FuzzerInjectionPoint(37);
                let v40 = 10;
FuzzerInjectionPoint(38);
                const v46 = {

                    next() {
FuzzerInjectionPoint(40);
                        v40--;
FuzzerInjectionPoint(41);
                        const v44 = v40 == 0;
FuzzerInjectionPoint(42);
                        return { done: v44, value: v40 };
FuzzerInjectionPoint(43);
                    },

                };
FuzzerInjectionPoint(45);
                return v46;
FuzzerInjectionPoint(46);
            },

        };
FuzzerInjectionPoint(48);
    }

}
FuzzerInjectionPoint(50);
try { C33(Symbol); } catch (e) {}
FuzzerInjectionPoint(51);
const v49 = new C33(v27);
FuzzerInjectionPoint(52);
const v50 = v49?.constructor;
FuzzerInjectionPoint(53);
try { new v50(v23); } catch (e) {}
FuzzerInjectionPoint(54);
new C33(v49);
FuzzerInjectionPoint(55);
const v53 = new C33(v15);
FuzzerInjectionPoint(56);
function f54(a55, a56) {
FuzzerInjectionPoint(57);
    const v57 = a55?.constructor;
FuzzerInjectionPoint(58);
    try { new v57(f54); } catch (e) {}
FuzzerInjectionPoint(59);
    const v74 = {

        a: a55,

        g: F0,

        get e() {
FuzzerInjectionPoint(63);
            function f60(a61) {
FuzzerInjectionPoint(64);
                function f63(a64) {
FuzzerInjectionPoint(65);
                    for (let v65 = 0; v65 < 32; v65++) {
FuzzerInjectionPoint(66);
                        this["p" + v65] = v65;
FuzzerInjectionPoint(67);
                    }
FuzzerInjectionPoint(68);
                }
FuzzerInjectionPoint(69);
                this.onmessage = f63;
FuzzerInjectionPoint(70);
                const v68 = %WasmStruct();
FuzzerInjectionPoint(71);
            }
FuzzerInjectionPoint(72);
            const v71 = [a56];
FuzzerInjectionPoint(73);
            new Worker(f60, { arguments: v71, type: "function" });
FuzzerInjectionPoint(74);
            return F0;
FuzzerInjectionPoint(75);
        },

    };
FuzzerInjectionPoint(77);
    return v74;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
f54(v53, C33);
FuzzerInjectionPoint(80);
f54(v15, v53).a;
FuzzerInjectionPoint(81);
f54(v15, v15).a;
FuzzerInjectionPoint(82);
const v83 = new Uint8Array(16);
FuzzerInjectionPoint(83);
v83.g = v83;
FuzzerInjectionPoint(84);
v83.lastIndexOf(1968574021);
FuzzerInjectionPoint(85);
Symbol.e = Symbol;
FuzzerInjectionPoint(86);
Symbol.for();