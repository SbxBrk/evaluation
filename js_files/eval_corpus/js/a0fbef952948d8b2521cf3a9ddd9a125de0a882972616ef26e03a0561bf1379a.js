
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v9 = {

        p(a7, a8) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f3(-0.7624556416769366, -0.7624556416769366);
FuzzerInjectionPoint(8);
const v11 = f3(673.1768705818531, 343.608529802729);
FuzzerInjectionPoint(9);
const v12 = f3(f3, f3);
FuzzerInjectionPoint(10);
function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(11);
    function f21(a22) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v68 = {

        set e(a24) {
FuzzerInjectionPoint(15);
            super.valueOf();
FuzzerInjectionPoint(16);
        },

        [v12](a27, a28, a29, a30) {
FuzzerInjectionPoint(18);
            let v33 = -632.125446696862;
FuzzerInjectionPoint(19);
            const v34 = a27 * -536870912;
FuzzerInjectionPoint(20);
            Math.sin();
FuzzerInjectionPoint(21);
            a27 - v34;
FuzzerInjectionPoint(22);
            class C37 {

            }
FuzzerInjectionPoint(24);
            class C38 extends C37 {

            }
FuzzerInjectionPoint(26);
            const v39 = C38();
FuzzerInjectionPoint(27);
            const v41 = Set();
FuzzerInjectionPoint(28);
            function f42() {
FuzzerInjectionPoint(29);
                try {
FuzzerInjectionPoint(30);
                } catch(e43) {
FuzzerInjectionPoint(31);
                }
FuzzerInjectionPoint(32);
                const v44 = v41[0];
FuzzerInjectionPoint(33);
                const v49 = {

                    p(a46, a47) {
FuzzerInjectionPoint(35);
                        this.propertyIsEnumerable(v39);
FuzzerInjectionPoint(36);
                    },

                };
FuzzerInjectionPoint(38);
                let v50;
FuzzerInjectionPoint(39);
                try { v50 = v49.propertyIsEnumerable(); } catch (e) {}
FuzzerInjectionPoint(40);
                let v51;
FuzzerInjectionPoint(41);
                try { v51 = v49.p(); } catch (e) {}
FuzzerInjectionPoint(42);
                const v52 = v51.constructor;
FuzzerInjectionPoint(43);
                let v53;
FuzzerInjectionPoint(44);
                try { v53 = v52(); } catch (e) {}
FuzzerInjectionPoint(45);
                try { v53.copyWithin(); } catch (e) {}
FuzzerInjectionPoint(46);
                class C55 {

                }
FuzzerInjectionPoint(48);
                const v56 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(54);
                const v57 = v56.constructor;
FuzzerInjectionPoint(55);
                try { v57(); } catch (e) {}
FuzzerInjectionPoint(56);
                const v59 = v51.valueOf();
FuzzerInjectionPoint(57);
                const v61 = v49["p"]();
FuzzerInjectionPoint(58);
                try { v61.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(59);
                const v63 = v61.valueOf(v44, v41, Set, v50);
FuzzerInjectionPoint(60);
                try { v63.find(v59); } catch (e) {}
FuzzerInjectionPoint(61);
                const v66 = {

                    get f() {
FuzzerInjectionPoint(63);
                    },

                };
FuzzerInjectionPoint(65);
            }
FuzzerInjectionPoint(66);
            --v33;
FuzzerInjectionPoint(67);
        },

    };
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
f16(-0.7624556416769366, v12, v11, -2n);
FuzzerInjectionPoint(71);
f16(343.608529802729, -15n, v12, 6n);
FuzzerInjectionPoint(72);
f16(343.608529802729, v11, v10, -2n);
FuzzerInjectionPoint(73);
function F72() {
FuzzerInjectionPoint(74);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
const v76 = Array instanceof F72;
FuzzerInjectionPoint(77);
const v77 = Array(255);
FuzzerInjectionPoint(78);
let v78;
FuzzerInjectionPoint(79);
try { v78 = v77.findIndex(Array); } catch (e) {}
FuzzerInjectionPoint(80);
new F72();
FuzzerInjectionPoint(81);
try {
FuzzerInjectionPoint(82);
const t0 = 7;
FuzzerInjectionPoint(83);
t0(0, 34);
FuzzerInjectionPoint(84);
} catch (e) {}
FuzzerInjectionPoint(85);
switch (v76) {

    case v76:
FuzzerInjectionPoint(87);
        v78[268435456] = 255;
FuzzerInjectionPoint(88);
        break;
FuzzerInjectionPoint(89);
}