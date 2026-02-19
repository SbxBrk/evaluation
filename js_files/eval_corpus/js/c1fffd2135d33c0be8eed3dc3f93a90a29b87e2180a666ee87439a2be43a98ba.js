
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [v0,v0];
FuzzerInjectionPoint(3);
const v2 = [v1];
FuzzerInjectionPoint(4);
const v3 = [v1,v2,v1,v1,v2];
FuzzerInjectionPoint(5);
function F4(a6) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v7 = this?.constructor;
FuzzerInjectionPoint(8);
    try { new v7(this); } catch (e) {}
FuzzerInjectionPoint(9);
    this.d = v2;
FuzzerInjectionPoint(10);
    this.g = v1;
FuzzerInjectionPoint(11);
    this.c = v0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
F4.arguments;
FuzzerInjectionPoint(14);
const v10 = new F4(v3);
FuzzerInjectionPoint(15);
const v11 = new F4(F4);

const v12 = v11?.valueOf;
FuzzerInjectionPoint(17);
try { new v12(); } catch (e) {}
FuzzerInjectionPoint(18);
new F4(v10);
FuzzerInjectionPoint(19);
class C15 extends F4 {

    a = v10;

    #o(a17, a18) {
FuzzerInjectionPoint(22);
        if (v10) {
FuzzerInjectionPoint(23);
            super[v11] = a17;
FuzzerInjectionPoint(24);
            class C22 {

                o(a24, a25) {
FuzzerInjectionPoint(26);
                    const v26 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                        0x01, 0x00,

                    ])));
FuzzerInjectionPoint(32);
                    a25.c |= -1295678622;
FuzzerInjectionPoint(33);
                    return -0.0;
FuzzerInjectionPoint(34);
                }

            }
FuzzerInjectionPoint(36);
            const v27 = new C22();
FuzzerInjectionPoint(37);
            const v28 = new C22();
FuzzerInjectionPoint(38);
            const v31 = v27.d;
FuzzerInjectionPoint(39);
            try { v28(); } catch (e) {}
FuzzerInjectionPoint(40);
            [v27,4096];
FuzzerInjectionPoint(41);
            function f34() {
FuzzerInjectionPoint(42);
                class C37 {

                    g;

                    c = -4.221877022850638;

                }
FuzzerInjectionPoint(46);
            }
FuzzerInjectionPoint(47);
            const v39 = new Uint8ClampedArray();
FuzzerInjectionPoint(48);
            for (const v41 of v39) {
FuzzerInjectionPoint(49);
                if (v31) {
FuzzerInjectionPoint(50);
                }
FuzzerInjectionPoint(51);
                BigInt64Array % BigInt64Array;
FuzzerInjectionPoint(52);
            }
FuzzerInjectionPoint(53);
            try {

                v3.#o(F4);
FuzzerInjectionPoint(55);
            } catch(e44) {
FuzzerInjectionPoint(56);
            }
FuzzerInjectionPoint(57);
        } else {
FuzzerInjectionPoint(58);
            gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(59);
        }
FuzzerInjectionPoint(60);
        return a17;
FuzzerInjectionPoint(61);
    }

}
FuzzerInjectionPoint(63);
const v50 = new C15();
FuzzerInjectionPoint(64);
new C15();
FuzzerInjectionPoint(65);
const v52 = new C15();
FuzzerInjectionPoint(66);
v52.g = v52;
FuzzerInjectionPoint(67);
const v53 = [268435441,-10706,128,-1515391077,38580,-1402878461,-37323714];

try { v53.map(v50); } catch (e) {}
FuzzerInjectionPoint(69);
[326218466,8,32430];
FuzzerInjectionPoint(70);
[5,-11,9007199254740990];
FuzzerInjectionPoint(71);
class C57 {

}
FuzzerInjectionPoint(73);
C57.prototype = C57;
FuzzerInjectionPoint(74);
const v58 = new C57();
FuzzerInjectionPoint(75);
class C60 {

    static #f;

    static #d = 4.466069204691195;

}

try { new C60(); } catch (e) {}

new C60();

for (let v63 = 0; v63 < 32; v63++) {

    v58["p" + v63] = v63;

}