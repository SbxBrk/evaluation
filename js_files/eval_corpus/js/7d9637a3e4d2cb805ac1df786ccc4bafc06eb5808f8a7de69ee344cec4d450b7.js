
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(481);
FuzzerInjectionPoint(2);
const v4 = new Uint16Array(2);
FuzzerInjectionPoint(3);
const v7 = v2[Symbol.replace];
FuzzerInjectionPoint(4);
try { v4.every(v7, v4); } catch (e) {}
FuzzerInjectionPoint(5);
for (let v11 = 0; v11 < 25; v11++) {
FuzzerInjectionPoint(6);
    v2["p" + v11] = v11;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new Int16Array(16);
FuzzerInjectionPoint(9);
class C15 {

    static {
FuzzerInjectionPoint(11);
        let v16 = this;
FuzzerInjectionPoint(12);
        v16[9] >>>= 2;
FuzzerInjectionPoint(13);
        for (let v17 = 0; v17 < 32; v17++) {
FuzzerInjectionPoint(14);
            function f20() {
FuzzerInjectionPoint(15);
                return -65537;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            class C21 extends f20 {

                [48762];

                p(a23, a24) {
FuzzerInjectionPoint(20);
                    const v25 = %WasmArray();
FuzzerInjectionPoint(21);
                }

                [-65537] = 48762;

                static f;

            }
FuzzerInjectionPoint(25);
            const v26 = new C21();
FuzzerInjectionPoint(26);
            function f29(a30, a31, a32) {
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            let v34 = undefined;
FuzzerInjectionPoint(29);
            if (v34--) {
FuzzerInjectionPoint(30);
                v26.__proto__ = 110;
FuzzerInjectionPoint(31);
            } else {
FuzzerInjectionPoint(32);
                v16 = Float32Array;
FuzzerInjectionPoint(33);
            }
FuzzerInjectionPoint(34);
            v34 | v34;
FuzzerInjectionPoint(35);
            v34 + v34;
FuzzerInjectionPoint(36);
            v34 >>> v34;
FuzzerInjectionPoint(37);
            const v40 = { [f29]: f29, d: WeakSet, h: f29 };
FuzzerInjectionPoint(38);
            v40[0] = v40;
FuzzerInjectionPoint(39);
            v2[v16 + v17] = v17;
FuzzerInjectionPoint(40);
        }
FuzzerInjectionPoint(41);
    }

}
FuzzerInjectionPoint(43);
new C15();
FuzzerInjectionPoint(44);
new C15();
FuzzerInjectionPoint(45);
new Uint32Array(29, 29, 29);