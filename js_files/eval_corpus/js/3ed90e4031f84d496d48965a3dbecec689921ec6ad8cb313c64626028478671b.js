
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
255 - 255;
FuzzerInjectionPoint(2);
new Int8Array(255);
FuzzerInjectionPoint(3);
const v6 = new Uint32Array(2250);
FuzzerInjectionPoint(4);
v6[968];
FuzzerInjectionPoint(5);
new Int32Array(1000);
FuzzerInjectionPoint(6);
function f11(a12, a13) {
FuzzerInjectionPoint(7);
    return a12;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f11.e = f11;
FuzzerInjectionPoint(10);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(11);
    a15 ?? a15;
FuzzerInjectionPoint(12);
    a16 ?? a16;
FuzzerInjectionPoint(13);
    a17 ?? a17;
FuzzerInjectionPoint(14);
    const v22 = Array();
FuzzerInjectionPoint(15);
    try { v22.find(f11); } catch (e) {}
FuzzerInjectionPoint(16);
    let v24 = "ujkv";
FuzzerInjectionPoint(17);
    let v28 = 1096533692n;
FuzzerInjectionPoint(18);
    function f29(a30, a31, a32, a33) {
FuzzerInjectionPoint(19);
        const v40 = {

            d: "65536",

            p(a35, a36, a37) {
FuzzerInjectionPoint(22);
                gc();
FuzzerInjectionPoint(23);
                return a32;
FuzzerInjectionPoint(24);
            },

            __proto__: "65536",

            f: a30,

            [a33]: a32,

            [-2]: a31,

            g: v24,

            [a30]: a30,

            ..."65536",

            47: a31,

        };
FuzzerInjectionPoint(34);
        return v40;
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    function f41() {
FuzzerInjectionPoint(37);
        const v42 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(38);
        v42[6] = v42;
FuzzerInjectionPoint(39);
        v28 ^= v28;
FuzzerInjectionPoint(40);
        function f43() {
FuzzerInjectionPoint(41);
            return v28;
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        const t42 = "29473";
FuzzerInjectionPoint(44);
        t42.__proto__ = "29473";
FuzzerInjectionPoint(45);
        for (let v44 = 0; v44 < 5; v44++) {
FuzzerInjectionPoint(46);
            const v45 = v42.constructor;
FuzzerInjectionPoint(47);
            class C46 extends v45 {

                static b;

                constructor(a48, a49) {
FuzzerInjectionPoint(50);
                    super();
FuzzerInjectionPoint(51);
                    v24 >>>= "29473";
FuzzerInjectionPoint(52);
                }

                static 3176;

            }
FuzzerInjectionPoint(55);
            function f50(a51) {
FuzzerInjectionPoint(56);
                return v42;
FuzzerInjectionPoint(57);
            }
FuzzerInjectionPoint(58);
            class C52 extends f50 {

                [v45] = v45;

            }
FuzzerInjectionPoint(61);
            new C46();
FuzzerInjectionPoint(62);
            Uint32Array = v42;
FuzzerInjectionPoint(63);
            v42 / v42;
FuzzerInjectionPoint(64);
            Uint32Array.length;
FuzzerInjectionPoint(65);
            v44 * v44;
FuzzerInjectionPoint(66);
        }
FuzzerInjectionPoint(67);
        return f41;
FuzzerInjectionPoint(68);
    }
FuzzerInjectionPoint(69);
    f41();
FuzzerInjectionPoint(70);
    f41();
FuzzerInjectionPoint(71);
    %OptimizeMaglevOnNextCall(f41);
FuzzerInjectionPoint(72);
    f41();
FuzzerInjectionPoint(73);
    f29(v28, v24, 268435439n, f29);
FuzzerInjectionPoint(74);
    const v65 = new SharedArrayBuffer(111, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(75);
    new Float64Array(v65);
FuzzerInjectionPoint(76);
    f29(268435439n, "29473", v28, f29(268435439n, v28, v28));
FuzzerInjectionPoint(77);
    function f71() {
FuzzerInjectionPoint(78);
        for (let v72 = 0; v72 < 5; v72++) {
FuzzerInjectionPoint(79);
            268435440 ?? v72;
FuzzerInjectionPoint(80);
        }
FuzzerInjectionPoint(81);
        for (let v74 = 0; v74 < 11; v74++) {
FuzzerInjectionPoint(82);
        }
FuzzerInjectionPoint(83);
        return 268435440;
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    f71();
FuzzerInjectionPoint(86);
    %OptimizeMaglevOnNextCall(f71);
FuzzerInjectionPoint(87);
    f71();
FuzzerInjectionPoint(88);
    const v77 = Array();
FuzzerInjectionPoint(89);
    try { v77.reverse(); } catch (e) {}
FuzzerInjectionPoint(90);
    return Array;
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
f14();