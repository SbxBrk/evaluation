
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
class C2 {

    static n(a4) {
FuzzerInjectionPoint(4);
        return this != Set;
FuzzerInjectionPoint(5);
    }

    constructor(a7) {
FuzzerInjectionPoint(7);
        let v10 = 1081467086;
FuzzerInjectionPoint(8);
        const v12 = this - ++v10;
FuzzerInjectionPoint(9);
        const v13 = v10--;
FuzzerInjectionPoint(10);
        const t9 = {};
FuzzerInjectionPoint(11);
        t9.a = Set;
FuzzerInjectionPoint(12);
        const v15 = {};
FuzzerInjectionPoint(13);
        v15.a = Set;
FuzzerInjectionPoint(14);
        v15.g = v12;
FuzzerInjectionPoint(15);
        const v16 = {};
FuzzerInjectionPoint(16);
        v16.a = Set;
FuzzerInjectionPoint(17);
        v16.g = v12;
FuzzerInjectionPoint(18);
        v16.e = v13;
FuzzerInjectionPoint(19);
        const v17 = {};
FuzzerInjectionPoint(20);
        v17.a = Set;
FuzzerInjectionPoint(21);
        v17.g = v12;
FuzzerInjectionPoint(22);
        v17.e = v10;
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
const v18 = new C2(C2);
FuzzerInjectionPoint(26);
new C2(v18, v1, v18, Set);
FuzzerInjectionPoint(27);
const v20 = new C2(v18, Set, C2);
FuzzerInjectionPoint(28);
function f21(a22, a23, a24, a25) {
FuzzerInjectionPoint(29);
    const v36 = {

        h: a24,

        [v20](a27, a28, a29) {
FuzzerInjectionPoint(32);
            this[0];
FuzzerInjectionPoint(33);
            new Set(this);
FuzzerInjectionPoint(34);
            let v32 = new WebAssembly.Memory({ initial: 9, address: 'i32' });
FuzzerInjectionPoint(35);
            return v32;
FuzzerInjectionPoint(36);
        },

        get f() {
FuzzerInjectionPoint(38);
            C2[2];
FuzzerInjectionPoint(39);
            this.__proto__;
FuzzerInjectionPoint(40);
            return a25;
FuzzerInjectionPoint(41);
        },

        92: v20,

        256: a22,

    };
FuzzerInjectionPoint(45);
    return v36;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f21(v1, v1, v18, f21(v20, v18, v18, v1));
FuzzerInjectionPoint(48);
f21(v20, C2, v20, v1);
FuzzerInjectionPoint(49);
new Map();
FuzzerInjectionPoint(50);
class C46 {

}
FuzzerInjectionPoint(52);
const v47 = new C46();
FuzzerInjectionPoint(53);
[2147483649,-14466,-65536,-9007199254740992,-15,4,127];
FuzzerInjectionPoint(54);
const v49 = delete C46?.c;
FuzzerInjectionPoint(55);
try { new v49(v47, v49, v49); } catch (e) {}
FuzzerInjectionPoint(56);
function f53(a54, a55) {
FuzzerInjectionPoint(57);
    function f56() {
FuzzerInjectionPoint(58);
        const v61 = {

            p(a58, a59) {
FuzzerInjectionPoint(60);
                this.d = this;
FuzzerInjectionPoint(61);
                let v60 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(62);
            },

        };
FuzzerInjectionPoint(64);
        try { v61.p(); } catch (e) {}
FuzzerInjectionPoint(65);
        const v65 = Array(1000);
FuzzerInjectionPoint(66);
        v65.b = v65;
FuzzerInjectionPoint(67);
        function f66() {
FuzzerInjectionPoint(68);
        }
FuzzerInjectionPoint(69);
        class C67 extends f66 {

            d = f66;

        }
FuzzerInjectionPoint(72);
        v61["p"]();
FuzzerInjectionPoint(73);
        return f56;
FuzzerInjectionPoint(74);
    }
FuzzerInjectionPoint(75);
    const v70 = f56();
FuzzerInjectionPoint(76);
    f56();
FuzzerInjectionPoint(77);
    const v73 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(78);
    function f74(a75, a76) {
FuzzerInjectionPoint(79);
        function f77() {
FuzzerInjectionPoint(80);
        }
FuzzerInjectionPoint(81);
        v70();
FuzzerInjectionPoint(82);
        return a75;
FuzzerInjectionPoint(83);
    }
FuzzerInjectionPoint(84);
    v73.toString = f74;
FuzzerInjectionPoint(85);
    class C79 extends Set {

        [v73] = v73;

    }
FuzzerInjectionPoint(88);
    return a55;
FuzzerInjectionPoint(89);
}
FuzzerInjectionPoint(90);
f53();
FuzzerInjectionPoint(91);
f53();
FuzzerInjectionPoint(92);
%OptimizeFunctionOnNextCall(f53);
FuzzerInjectionPoint(93);
f53();