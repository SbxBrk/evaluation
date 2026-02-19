
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v10 = {

        get flags() {
FuzzerInjectionPoint(5);
            const v3 = %WasmStruct();
FuzzerInjectionPoint(6);
            v3[v3] = this;
FuzzerInjectionPoint(7);
            this.toString = v3;
FuzzerInjectionPoint(8);
            this[this] |= v3;
FuzzerInjectionPoint(9);
            return v0;
FuzzerInjectionPoint(10);
        },

        MAX_SAFE_INTEGER: v0,

        valueOf() {
FuzzerInjectionPoint(13);
            for (let v5 = 0; v5 < 32; v5++) {
FuzzerInjectionPoint(14);
                this["p" + v5] = v5;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            try {
FuzzerInjectionPoint(17);
                super.isView(v0, this, this, v0);
FuzzerInjectionPoint(18);
            } catch(e9) {
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            return v0;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return v10;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
const v12 = f1();
FuzzerInjectionPoint(27);
const v14 = f1()?.toLocaleString;
FuzzerInjectionPoint(28);
try { new v14(); } catch (e) {}
FuzzerInjectionPoint(29);
BigInt64Array.length;
FuzzerInjectionPoint(30);
const v19 = new BigInt64Array(13);
FuzzerInjectionPoint(31);
const v22 = new Uint16Array(214);
FuzzerInjectionPoint(32);
new Uint32Array(3784);
FuzzerInjectionPoint(33);
const v26 = [-2.220446049250313e-16,-328008.1676476556,-212.8911012205623];
FuzzerInjectionPoint(34);
try { v26.concat(v26); } catch (e) {}
FuzzerInjectionPoint(35);
const v28 = [NaN,-3.0,-1.143343872895207e+308,-2.0,-78584.51956047688,6.2218945322514365,-203.0976612475954,0.0];
FuzzerInjectionPoint(36);
v28.toString = f1;
FuzzerInjectionPoint(37);
const v29 = [-3.0,-3.0,9.979479837405005,291.39304012444336,-5.0,-4.0,-509.97514388984877,-3.0,0.9960639624260388];
FuzzerInjectionPoint(38);
const v30 = v29?.concat;
FuzzerInjectionPoint(39);
try { new v30(v12); } catch (e) {}
FuzzerInjectionPoint(40);
function f32() {
FuzzerInjectionPoint(41);
    return f1;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
function f33(a34) {
FuzzerInjectionPoint(44);
    v22 - v19;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
Object.defineProperty(v29, "toString", { configurable: true, enumerable: true, get: f32, set: f33 });
FuzzerInjectionPoint(47);
class C38 {

    constructor(a40, a41) {
FuzzerInjectionPoint(49);
        function f42(a43, a44) {
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
        let v45;
FuzzerInjectionPoint(52);
        try { v45 = a41.flat(); } catch (e) {}
FuzzerInjectionPoint(53);
        try { v45.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(54);
        for (let v47 = 0; v47 < 73; v47++) {
FuzzerInjectionPoint(55);
        }
FuzzerInjectionPoint(56);
        const v49 = Symbol.iterator;
FuzzerInjectionPoint(57);
        const v54 = {

            [v49]() {
FuzzerInjectionPoint(59);
                const v53 = {

                    next() {
FuzzerInjectionPoint(61);
                        const v52 = {};
FuzzerInjectionPoint(62);
                    },

                };
FuzzerInjectionPoint(64);
            },

        };
FuzzerInjectionPoint(66);
    }

}
FuzzerInjectionPoint(68);
new C38(v28, v29);
FuzzerInjectionPoint(69);
new C38(v26, v28);
FuzzerInjectionPoint(70);
const v57 = [-1000.0,-2.220446049250313e-16,0.6887866808183691,-1000000000000.0,-1000000000000.0];
FuzzerInjectionPoint(71);
v57[1];
FuzzerInjectionPoint(72);
const v60 = 255 & v57;
FuzzerInjectionPoint(73);
v60 * v60;