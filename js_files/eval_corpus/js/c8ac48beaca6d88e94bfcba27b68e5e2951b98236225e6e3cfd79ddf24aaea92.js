
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-Infinity;
FuzzerInjectionPoint(2);
class C2 {

    get g() {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
        } catch(e4) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

    o(a6, a7, a8) {
FuzzerInjectionPoint(9);
        for (const v9 of a8) {
FuzzerInjectionPoint(10);
            Object.defineProperty(this, 1, { enumerable: true, value: -0.0 });
FuzzerInjectionPoint(11);
            function f13() {
FuzzerInjectionPoint(12);
                return { c: null, type: -4.671966345529839e+307 };
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            class C16 {

                9 = f13;

            }
FuzzerInjectionPoint(17);
            function f17(a18, a19) {
FuzzerInjectionPoint(18);
                function f20(a21, a22) {
FuzzerInjectionPoint(19);
                    const v23 = {};
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                function f25(a26) {
FuzzerInjectionPoint(22);
                    function* f27(a28, a29, a30) {
FuzzerInjectionPoint(23);
                    }
FuzzerInjectionPoint(24);
                    function f31(a32) {
FuzzerInjectionPoint(25);
                    }
FuzzerInjectionPoint(26);
                    class C33 {

                        static {
FuzzerInjectionPoint(28);
                            try { this(); } catch (e) {}
FuzzerInjectionPoint(29);
                            function f36() {
FuzzerInjectionPoint(30);
                                return f36;
FuzzerInjectionPoint(31);
                            }
FuzzerInjectionPoint(32);
                            function f37(a38) {
FuzzerInjectionPoint(33);
                                return C33;
FuzzerInjectionPoint(34);
                            }
FuzzerInjectionPoint(35);
                            try { f37(); } catch (e) {}
FuzzerInjectionPoint(36);
                            let v40;
FuzzerInjectionPoint(37);
                            try { v40 = f37.bind(); } catch (e) {}
FuzzerInjectionPoint(38);
                            try { v40(); } catch (e) {}
FuzzerInjectionPoint(39);
                        }

                    }
FuzzerInjectionPoint(41);
                    try { C33.toString(); } catch (e) {}
FuzzerInjectionPoint(42);
                }
FuzzerInjectionPoint(43);
                this.onmessage = f25;
FuzzerInjectionPoint(44);
                class C43 {

                }
FuzzerInjectionPoint(46);
                function f44(a45, a46, a47) {
FuzzerInjectionPoint(47);
                    class C49 extends Date {

                    }
FuzzerInjectionPoint(49);
                }
FuzzerInjectionPoint(50);
            }
FuzzerInjectionPoint(51);
            const v52 = [];
FuzzerInjectionPoint(52);
            new Worker(f17, { arguments: v52, type: "function" });
FuzzerInjectionPoint(53);
            const v57 = new SharedArrayBuffer(621, { maxByteLength: 621 });
FuzzerInjectionPoint(54);
            new Uint8Array(v57);
FuzzerInjectionPoint(55);
        }
FuzzerInjectionPoint(56);
        return a8;
FuzzerInjectionPoint(57);
    }

}
FuzzerInjectionPoint(59);
const v60 = new C2();
FuzzerInjectionPoint(60);
C2 ?? C2;
FuzzerInjectionPoint(61);
8 + 8;
FuzzerInjectionPoint(62);
try { Uint32Array.filter(v60); } catch (e) {}
FuzzerInjectionPoint(63);
Uint32Array ?? Uint32Array;
FuzzerInjectionPoint(64);
new Float64Array(1988);
FuzzerInjectionPoint(65);
let v72 = 3;
FuzzerInjectionPoint(66);
v72--;
FuzzerInjectionPoint(67);
4 >>> 4;
FuzzerInjectionPoint(68);
4 / 4;
FuzzerInjectionPoint(69);
function f77() {
FuzzerInjectionPoint(70);
    const v78 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(71);
    v78[3] = v78;
FuzzerInjectionPoint(72);
    for (let v79 = 0; v79 < 5; v79++) {
FuzzerInjectionPoint(73);
        4 > v79;
FuzzerInjectionPoint(74);
        const v81 = v78[v79];
FuzzerInjectionPoint(75);
        let v82 = v72++;
FuzzerInjectionPoint(76);
        v82 / v82;
FuzzerInjectionPoint(77);
        v82++;
FuzzerInjectionPoint(78);
        const v85 = v81 || v81;
FuzzerInjectionPoint(79);
        v85 + v85;
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    return v78;
FuzzerInjectionPoint(82);
}
FuzzerInjectionPoint(83);
f77();
FuzzerInjectionPoint(84);
f77();
FuzzerInjectionPoint(85);
%OptimizeMaglevOnNextCall(f77);
FuzzerInjectionPoint(86);
f77();