
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v5 = 1096533692n;
FuzzerInjectionPoint(2);
function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(3);
    const v17 = {

        d: "65536",

        p(a12, a13, a14) {
FuzzerInjectionPoint(6);
            gc();
FuzzerInjectionPoint(7);
            return a9;
FuzzerInjectionPoint(8);
        },

        __proto__: "65536",

        f: a7,

        [a10]: a9,

        [-2]: a8,

        947: v5,

        g: "ujkv",

        [a7]: a7,

        ..."65536",

        47: a8,

    };
FuzzerInjectionPoint(19);
    return v17;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
function f18() {
FuzzerInjectionPoint(22);
    const v19 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(23);
    v19[6] = v19;
FuzzerInjectionPoint(24);
    v5 ^= v5;
FuzzerInjectionPoint(25);
    function f20() {
FuzzerInjectionPoint(26);
        return v5;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    const t27 = "29473";
FuzzerInjectionPoint(29);
    t27.__proto__ = "29473";
FuzzerInjectionPoint(30);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(31);
        const v22 = v19.constructor;
FuzzerInjectionPoint(32);
        class C23 extends v22 {

            static b;

            static [v21];

            static 3176;

        }
FuzzerInjectionPoint(37);
        function f24(a25) {
FuzzerInjectionPoint(38);
            return v19;
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        class C26 extends f24 {

            [v22] = v22;

        }
FuzzerInjectionPoint(43);
        new C23();
FuzzerInjectionPoint(44);
        Uint32Array = v19;
FuzzerInjectionPoint(45);
        v19 / v19;
FuzzerInjectionPoint(46);
        Uint32Array.length;
FuzzerInjectionPoint(47);
        v21 * v21;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    return f18;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f18();
FuzzerInjectionPoint(52);
f18();
FuzzerInjectionPoint(53);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(54);
f18();
FuzzerInjectionPoint(55);
f6(v5, "ujkv", 268435439n, f6);
FuzzerInjectionPoint(56);
const v40 = new SharedArrayBuffer(111, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(57);
new Float64Array(v40);
FuzzerInjectionPoint(58);
f6(268435439n, "29473", v5, f6(268435439n, v5, v5, v5));
FuzzerInjectionPoint(59);
function f46() {
FuzzerInjectionPoint(60);
    for (let v47 = 0; v47 < 5; v47++) {
FuzzerInjectionPoint(61);
        268435440 ?? v47;
FuzzerInjectionPoint(62);
    }
FuzzerInjectionPoint(63);
    for (let v49 = 0; v49 < 11; v49++) {
FuzzerInjectionPoint(64);
    }
FuzzerInjectionPoint(65);
    return 268435440;
FuzzerInjectionPoint(66);
}
FuzzerInjectionPoint(67);
f46();
FuzzerInjectionPoint(68);
f46();
FuzzerInjectionPoint(69);
%OptimizeMaglevOnNextCall(f46);
FuzzerInjectionPoint(70);
f46();