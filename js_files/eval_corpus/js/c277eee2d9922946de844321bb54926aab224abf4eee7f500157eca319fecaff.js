
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static set g(a5) {
FuzzerInjectionPoint(3);
        try { a5(); } catch (e) {}
FuzzerInjectionPoint(4);
        this.g;
FuzzerInjectionPoint(5);
        const v8 = %WasmArray();
FuzzerInjectionPoint(6);
    }

    constructor(a10) {
FuzzerInjectionPoint(8);
        for (let v11 = 0; v11 < 32; v11++) {
FuzzerInjectionPoint(9);
            try { ("p").codePointAt("p"); } catch (e) {}
FuzzerInjectionPoint(10);
            this["p" + v11] = v11;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
const v15 = new C3(9);
FuzzerInjectionPoint(15);
v15.p14;
FuzzerInjectionPoint(16);
const v17 = new C3(v15);
FuzzerInjectionPoint(17);
v17.d = v17;
FuzzerInjectionPoint(18);
const v18 = new C3(v17);
FuzzerInjectionPoint(19);
function f19() {
FuzzerInjectionPoint(20);
    return 0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(23);
    a23.e = a23;
FuzzerInjectionPoint(24);
    const v37 = {

        __proto__: v18,

        [f19]: v18,

        [0]: C3,

        p(a25, a26, a27, a28) {
FuzzerInjectionPoint(29);
            this.__proto__;
FuzzerInjectionPoint(30);
            try {
FuzzerInjectionPoint(31);
                super.every();
FuzzerInjectionPoint(32);
                for (const v31 in v17) {
FuzzerInjectionPoint(33);
                    f20(a28, a25, a26);
FuzzerInjectionPoint(34);
                    %PrepareFunctionForOptimization(f20);
FuzzerInjectionPoint(35);
                    f20(a28, a25, a26);
FuzzerInjectionPoint(36);
                    f20(a28, a25, a26);
FuzzerInjectionPoint(37);
                    %OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(38);
                    f20(a28, a25, a26);
FuzzerInjectionPoint(39);
                }
FuzzerInjectionPoint(40);
            } catch(e36) {
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            return a21;
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    v37[0] = v37;
FuzzerInjectionPoint(46);
    return v37;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
f20(v17, v15, v15)[0];
FuzzerInjectionPoint(49);
f20(v18, v17, v17);
FuzzerInjectionPoint(50);
f20(C3, v18, v15);
FuzzerInjectionPoint(51);
class C43 {

    constructor(a45, a46) {
FuzzerInjectionPoint(53);
        const v47 = this?.propertyIsEnumerable;
FuzzerInjectionPoint(54);
        try { new v47(this); } catch (e) {}
FuzzerInjectionPoint(55);
        a45 ?? a45;
FuzzerInjectionPoint(56);
        a46 ?? a46;
FuzzerInjectionPoint(57);
    }

}
FuzzerInjectionPoint(59);
try { C43.toString(); } catch (e) {}
FuzzerInjectionPoint(60);
const v52 = new C43();
FuzzerInjectionPoint(61);
const v53 = v52?.constructor;
FuzzerInjectionPoint(62);
try { new v53(v52, v17); } catch (e) {}
FuzzerInjectionPoint(63);
class C57 {

    static n(a59, a60, a61) {
FuzzerInjectionPoint(65);
        const v67 = {

            o(a64, a65) {
FuzzerInjectionPoint(67);
            },

            [Symbol]() {
FuzzerInjectionPoint(69);
            },

        };
FuzzerInjectionPoint(71);
    }

}
FuzzerInjectionPoint(73);
13n - 13n;
FuzzerInjectionPoint(74);
const v70 = (13n).constructor;
FuzzerInjectionPoint(75);
try { v70.call(9); } catch (e) {}
FuzzerInjectionPoint(76);
Float64Array.g = Float64Array;
FuzzerInjectionPoint(77);
const v73 = new Float64Array();
FuzzerInjectionPoint(78);
v73.buffer;
FuzzerInjectionPoint(79);
16n >> 16n;
FuzzerInjectionPoint(80);
const v77 = new C57();
FuzzerInjectionPoint(81);
new C57();
FuzzerInjectionPoint(82);
const v79 = new C57();
FuzzerInjectionPoint(83);
const v80 = v79?.constructor;
FuzzerInjectionPoint(84);
try { new v80(); } catch (e) {}
FuzzerInjectionPoint(85);
-1000000.0 / -1000000.0;
FuzzerInjectionPoint(86);
const t84 = -1000000.0;
FuzzerInjectionPoint(87);
t84.b = -1000000.0;
FuzzerInjectionPoint(88);
function f88() {
FuzzerInjectionPoint(89);
    for (let v89 = 0; v89 < 5; v89++) {
FuzzerInjectionPoint(90);
        const v90 = -v89;
FuzzerInjectionPoint(91);
        try { new Array(0); } catch (e) {}
FuzzerInjectionPoint(92);
        if (v90) {
FuzzerInjectionPoint(93);
            C43[Symbol.unscopables] = 122;
FuzzerInjectionPoint(94);
        } else {
FuzzerInjectionPoint(95);
            const v96 = [v17];
FuzzerInjectionPoint(96);
            const v97 = [v96,v79,v96,0,v89];
FuzzerInjectionPoint(97);
            [v17,v97,v90,v97];
FuzzerInjectionPoint(98);
        }
FuzzerInjectionPoint(99);
        const v99 = Array(122);
FuzzerInjectionPoint(100);
        v99.g = v99;
FuzzerInjectionPoint(101);
        v99[26] = v77;
FuzzerInjectionPoint(102);
        const v100 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(103);
        const v101 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(104);
        const v102 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(105);
        function f103(a104, a105) {
FuzzerInjectionPoint(106);
            a104[1] = a104;
FuzzerInjectionPoint(107);
            a105 ?? a105;
FuzzerInjectionPoint(108);
            const v108 = {

                3: v101,

                [v99]: v100,

                valueOf() {
FuzzerInjectionPoint(112);
                },

                ...v102,

            };
FuzzerInjectionPoint(115);
        }
FuzzerInjectionPoint(116);
        f103(v102);
FuzzerInjectionPoint(117);
        f103(v89, v89);
FuzzerInjectionPoint(118);
    }
FuzzerInjectionPoint(119);
    return f88;
FuzzerInjectionPoint(120);
}
FuzzerInjectionPoint(121);
f88.d = f88;
FuzzerInjectionPoint(122);
const v111 = f88();
FuzzerInjectionPoint(123);
v111.prototype = v111;
FuzzerInjectionPoint(124);
const v112 = v111();
FuzzerInjectionPoint(125);
try { v112(); } catch (e) {}
FuzzerInjectionPoint(126);
%OptimizeMaglevOnNextCall(f88);
FuzzerInjectionPoint(127);
f88();