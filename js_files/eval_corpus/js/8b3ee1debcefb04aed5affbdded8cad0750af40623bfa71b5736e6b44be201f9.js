
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array();
FuzzerInjectionPoint(2);
new Int8Array();
FuzzerInjectionPoint(3);
const v6 = [-2147483649,255,14,8,-1,-7,5,-1073741824,1073741824,-35083];
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        const v10 = delete v6[10];
FuzzerInjectionPoint(8);
        new Set();
FuzzerInjectionPoint(9);
        let v14 = 1e-15;
FuzzerInjectionPoint(10);
        const v16 = new Uint32Array();
FuzzerInjectionPoint(11);
        function f17() {
FuzzerInjectionPoint(12);
            const v28 = {

                valueOf(a20, a21) {
FuzzerInjectionPoint(14);
                    a20 ?? a20;
FuzzerInjectionPoint(15);
                    gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(16);
                },

                [1073741824]: 1073741824,

            };
FuzzerInjectionPoint(19);
            return v28;
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        const v29 = f17();
FuzzerInjectionPoint(22);
        const v30 = f17();
FuzzerInjectionPoint(23);
        function f31(a32, a33) {
FuzzerInjectionPoint(24);
            const v36 = {

                b: f17,

                ...a32,

                get c() {
FuzzerInjectionPoint(28);
                    a33--;
FuzzerInjectionPoint(29);
                },

            };
FuzzerInjectionPoint(31);
            return v36;
FuzzerInjectionPoint(32);
        }
FuzzerInjectionPoint(33);
        const v38 = f31(f31(v30, v29), v30);
FuzzerInjectionPoint(34);
        121 >>> 121;
FuzzerInjectionPoint(35);
        with (v38) {
FuzzerInjectionPoint(36);
            f = b;
FuzzerInjectionPoint(37);
        }
FuzzerInjectionPoint(38);
        (121)[97];
FuzzerInjectionPoint(39);
        v38.a = 1137335585n;
FuzzerInjectionPoint(40);
        function f47(a48, a49) {
FuzzerInjectionPoint(41);
            const v50 = { f: WeakSet, e: WeakSet, c: WeakSet };
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        class C51 {

            constructor(a53, a54) {
FuzzerInjectionPoint(45);
            }

        }
FuzzerInjectionPoint(47);
        new BigInt64Array();
FuzzerInjectionPoint(48);
        function f59() {
FuzzerInjectionPoint(49);
            ({"length":v14,} = v16);
FuzzerInjectionPoint(50);
            for (let v60 = 0; v60 < 5; v60++) {
FuzzerInjectionPoint(51);
            }
FuzzerInjectionPoint(52);
        }
FuzzerInjectionPoint(53);
        f59();
FuzzerInjectionPoint(54);
        f59();
FuzzerInjectionPoint(55);
        f7 - f7;
FuzzerInjectionPoint(56);
        v10 / 268435440;
FuzzerInjectionPoint(57);
        -9 * 268435440;
FuzzerInjectionPoint(58);
        Math.log1p();
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f7();
FuzzerInjectionPoint(62);
f7();
FuzzerInjectionPoint(63);
f7();