
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    const v4 = [11,-46062,11,8402];
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        -v5;
FuzzerInjectionPoint(5);
        let v7 = v5 || v5;
FuzzerInjectionPoint(6);
        v7++;
FuzzerInjectionPoint(7);
        let v12 = 257;
FuzzerInjectionPoint(8);
        v12++;
FuzzerInjectionPoint(9);
        4n / 4n;
FuzzerInjectionPoint(10);
        new Int8Array();
FuzzerInjectionPoint(11);
        class C24 {

        }
FuzzerInjectionPoint(13);
        C24.prototype;
FuzzerInjectionPoint(14);
        function f26() {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        try { f26(); } catch (e) {}
FuzzerInjectionPoint(17);
        f26();
FuzzerInjectionPoint(18);
        f26();
FuzzerInjectionPoint(19);
        new Uint8ClampedArray();
FuzzerInjectionPoint(20);
        const v35 = 512 >> 512;
FuzzerInjectionPoint(21);
        try { new Uint8ClampedArray(v4, v4, 46058); } catch (e) {}
FuzzerInjectionPoint(22);
        new Uint8ClampedArray();
FuzzerInjectionPoint(23);
        function f42(a43, a44, a45) {
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        f42.g = f42;
FuzzerInjectionPoint(26);
        try { new BigUint64Array(); } catch (e) {}
FuzzerInjectionPoint(27);
        try { Map.bind(3916); } catch (e) {}
FuzzerInjectionPoint(28);
        function f49() {
FuzzerInjectionPoint(29);
            return Map;
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        const v51 = new BigUint64Array(3916);
FuzzerInjectionPoint(32);
        function f52(a53, a54, a55) {
FuzzerInjectionPoint(33);
            a53 ?? a53;
FuzzerInjectionPoint(34);
            a54 ?? a54;
FuzzerInjectionPoint(35);
            a55 ?? a55;
FuzzerInjectionPoint(36);
            a54 ?? a54;
FuzzerInjectionPoint(37);
            v51[185];
FuzzerInjectionPoint(38);
            Int8Array.d = Int8Array;
FuzzerInjectionPoint(39);
            function f64(a65, a66, a67) {
FuzzerInjectionPoint(40);
                const v71 = {

                    ...f64,

                    get f() {
FuzzerInjectionPoint(43);
                        return 129;
FuzzerInjectionPoint(44);
                    },

                    b: a65,

                    h: a66,

                    set c(a70) {
FuzzerInjectionPoint(48);
                    },

                    e: 10,

                    a: Int8Array,

                    ...a65,

                };
FuzzerInjectionPoint(53);
                return v71;
FuzzerInjectionPoint(54);
            }
FuzzerInjectionPoint(55);
            try { f64.bind(a54); } catch (e) {}
FuzzerInjectionPoint(56);
            const v73 = a53 ?? a53;
FuzzerInjectionPoint(57);
            function f76(a77) {
FuzzerInjectionPoint(58);
                return 1024;
FuzzerInjectionPoint(59);
            }
FuzzerInjectionPoint(60);
            Uint16Array.toString = f76;
FuzzerInjectionPoint(61);
            const v78 = a55 ?? a55;
FuzzerInjectionPoint(62);
            v78 ?? v78;
FuzzerInjectionPoint(63);
            class C82 {

                static [v35] = 16;

                128;

                [257];

            }
FuzzerInjectionPoint(68);
            C82[512];
FuzzerInjectionPoint(69);
            const v89 = {

                [a53](a85, a86) {
FuzzerInjectionPoint(71);
                    a85 ?? a85;
FuzzerInjectionPoint(72);
                    a86 ?? a86;
FuzzerInjectionPoint(73);
                },

            };
FuzzerInjectionPoint(75);
            v89.undefined(v73, v73);
FuzzerInjectionPoint(76);
        }
FuzzerInjectionPoint(77);
        f52();
FuzzerInjectionPoint(78);
        f52();
FuzzerInjectionPoint(79);
        %OptimizeFunctionOnNextCall(f52);
FuzzerInjectionPoint(80);
        const v93 = f52();
FuzzerInjectionPoint(81);
        v93 ?? v93;
FuzzerInjectionPoint(82);
        const v95 = v4[v5];
FuzzerInjectionPoint(83);
        v95 & v95;
FuzzerInjectionPoint(84);
        let v97 = v95 >> v95;
FuzzerInjectionPoint(85);
        v97--;
FuzzerInjectionPoint(86);
        v95 === v95;
FuzzerInjectionPoint(87);
    }
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
f3.d = f3;
FuzzerInjectionPoint(90);
f3();
FuzzerInjectionPoint(91);
const v101 = f3();
FuzzerInjectionPoint(92);
v101 ?? v101;
FuzzerInjectionPoint(93);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(94);
const v103 = f3();
FuzzerInjectionPoint(95);
v103 ?? v103;
FuzzerInjectionPoint(96);
class C105 {

    #toString(a107) {
FuzzerInjectionPoint(98);
        throw a107;
FuzzerInjectionPoint(99);
        const v112 = new g(1024, { maxByteLength: 65536 }, v103, "a");
FuzzerInjectionPoint(100);
        new Uint32Array(v112);
FuzzerInjectionPoint(101);
        return this;
FuzzerInjectionPoint(102);
    }

    static #g = "59709";

}
FuzzerInjectionPoint(105);
const v115 = new C105();
FuzzerInjectionPoint(106);
const v116 = v115?.constructor;
FuzzerInjectionPoint(107);
try { new v116(); } catch (e) {}
FuzzerInjectionPoint(108);
const v118 = new C105(f3);
FuzzerInjectionPoint(109);
const v119 = v118?.__defineGetter__;
FuzzerInjectionPoint(110);
try { new v119(v118, 46058); } catch (e) {}
FuzzerInjectionPoint(111);
new C105();
FuzzerInjectionPoint(112);
function f122() {
FuzzerInjectionPoint(113);
    for (let v123 = 0; v123 < 5; v123++) {
FuzzerInjectionPoint(114);
    }
FuzzerInjectionPoint(115);
}