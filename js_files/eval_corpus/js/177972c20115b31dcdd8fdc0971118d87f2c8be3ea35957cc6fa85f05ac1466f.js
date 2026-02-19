
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\xf0\x9f\x92\xa9OGs(\2)(\1)[4Uf6]/ugi;
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
new Uint8Array(C4, C4, 10);
FuzzerInjectionPoint(5);
class C8 {

}
FuzzerInjectionPoint(7);
function f9() {
FuzzerInjectionPoint(8);
    const v15 = {

        p(a11, a12) {
FuzzerInjectionPoint(10);
            this.d = this;
FuzzerInjectionPoint(11);
            let v13 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(12);
            try { v13.type(); } catch (e) {}
FuzzerInjectionPoint(13);
            return v13;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    const v18 = v15["p"]().valueOf();
FuzzerInjectionPoint(17);
    const v21 = {

        get f() {
FuzzerInjectionPoint(19);
            const v20 = { value: v18 };
FuzzerInjectionPoint(20);
        },

    };
FuzzerInjectionPoint(22);
    function f23(a24) {
FuzzerInjectionPoint(23);
        const v26 = {

            d: a24,

            [WeakMap]: a24,

            get h() {
FuzzerInjectionPoint(27);
                a24 |= WeakMap;
FuzzerInjectionPoint(28);
            },

            ...WeakMap,

        };
FuzzerInjectionPoint(31);
        const v30 = [536870912,1979792005,-1024];
FuzzerInjectionPoint(32);
        const v31 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(33);
        const v32 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(34);
        class C33 {

            2981 = v31;

            static #o(a35, a36, a37, a38) {
FuzzerInjectionPoint(37);
            }

            9 = 4294967295n;

            static 6 = Array;

        }
FuzzerInjectionPoint(41);
        for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(42);
            v30["I" + v39] = v39;
FuzzerInjectionPoint(43);
        }
FuzzerInjectionPoint(44);
        return Array;
FuzzerInjectionPoint(45);
        const v42 = v32.toSpliced(C33, v31);
FuzzerInjectionPoint(46);
        function F44(a46, a47, a48) {
FuzzerInjectionPoint(47);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(48);
            this.c = v42;
FuzzerInjectionPoint(49);
        }
FuzzerInjectionPoint(50);
        F44(Array);
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    const v50 = f23(f23);
FuzzerInjectionPoint(53);
    const v51 = f23(WeakMap);
FuzzerInjectionPoint(54);
    const v52 = f23();
FuzzerInjectionPoint(55);
    function f53() {
FuzzerInjectionPoint(56);
    }
FuzzerInjectionPoint(57);
    Set.size /= v51;
FuzzerInjectionPoint(58);
    try { v52.o(WeakMap, WeakMap); } catch (e) {}
FuzzerInjectionPoint(59);
    Math.round();
FuzzerInjectionPoint(60);
    Math.atan();
FuzzerInjectionPoint(61);
    class C60 extends f23 {

        5 = f53;

    }
FuzzerInjectionPoint(64);
    new C60();
FuzzerInjectionPoint(65);
    new C60(WeakMap, v50);
FuzzerInjectionPoint(66);
    class C63 extends C60 {

        7;

    }
FuzzerInjectionPoint(69);
    C63.__lookupSetter__;
FuzzerInjectionPoint(70);
    ("stringify").anchor("stringify");
FuzzerInjectionPoint(71);
    const v68 = [-926.9040540719922];
FuzzerInjectionPoint(72);
    function f72() {
FuzzerInjectionPoint(73);
        !-0.0;
FuzzerInjectionPoint(74);
        [11,-46062,11,8402];
FuzzerInjectionPoint(75);
        for (let v76 = 0; v76 < 5; v76++) {
FuzzerInjectionPoint(76);
        }
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
    function f81() {
FuzzerInjectionPoint(79);
        return f81;
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    const t80 = 65535n;
FuzzerInjectionPoint(82);
    t80.d = Uint8ClampedArray;
FuzzerInjectionPoint(83);
    new Uint8ClampedArray();
FuzzerInjectionPoint(84);
    Array(Uint8ClampedArray);
FuzzerInjectionPoint(85);
    [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(86);
    const v90 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(87);
    function f92(a93, a94) {
FuzzerInjectionPoint(88);
        const v95 = { __proto__: v68, get: f72 };
FuzzerInjectionPoint(89);
        v95[24] = 549187200;
FuzzerInjectionPoint(90);
        return v95;
FuzzerInjectionPoint(91);
    }
FuzzerInjectionPoint(92);
    v0.length;
FuzzerInjectionPoint(93);
    f92(v90);
FuzzerInjectionPoint(94);
    f92();
FuzzerInjectionPoint(95);
    f72(undefined, 3118);
FuzzerInjectionPoint(96);
    return f9;
FuzzerInjectionPoint(97);
}
FuzzerInjectionPoint(98);
const v102 = f9();
FuzzerInjectionPoint(99);
f9();
FuzzerInjectionPoint(100);
const v105 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(101);
function f106(a107, a108) {
FuzzerInjectionPoint(102);
    %OptimizeFunctionOnNextCall(v102);
FuzzerInjectionPoint(103);
    v102();
FuzzerInjectionPoint(104);
}
FuzzerInjectionPoint(105);
v105.toString = f106;
FuzzerInjectionPoint(106);
class C110 extends Set {

    [v105] = v105;

}