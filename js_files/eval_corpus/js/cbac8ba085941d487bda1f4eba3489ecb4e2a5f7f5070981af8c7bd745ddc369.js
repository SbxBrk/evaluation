
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v9 = {

        get f() {
FuzzerInjectionPoint(4);
            for (const v5 of "m") {
FuzzerInjectionPoint(5);
                try {
FuzzerInjectionPoint(6);
                    this.max("bigint", 1000000.0, "bigint", this);
FuzzerInjectionPoint(7);
                } catch(e8) {
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return "m";
FuzzerInjectionPoint(11);
        },

        b: f0,

        g: "bigint",

        __proto__: "bigint",

        ..."m",

        d: f0,

        6: -1000000.0,

        f: "m",

        h: "m",

    };
FuzzerInjectionPoint(21);
    v9[6];
FuzzerInjectionPoint(22);
    return v9;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v11 = f0();
FuzzerInjectionPoint(25);
const v12 = f0();
FuzzerInjectionPoint(26);
const v13 = f0();
FuzzerInjectionPoint(27);
v13.h = v13;
FuzzerInjectionPoint(28);
function f14() {
FuzzerInjectionPoint(29);
    return v11;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
class C15 extends f0 {

    [v12] = v12;

    static set f(a17) {
FuzzerInjectionPoint(34);
        if (a17 == a17) {
FuzzerInjectionPoint(35);
            v11.__proto__;
FuzzerInjectionPoint(36);
        } else {
FuzzerInjectionPoint(37);
            f0();
FuzzerInjectionPoint(38);
            %PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(39);
            f0();
FuzzerInjectionPoint(40);
            f0();
FuzzerInjectionPoint(41);
            %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(42);
            f0();
FuzzerInjectionPoint(43);
        }
FuzzerInjectionPoint(44);
    }

}
FuzzerInjectionPoint(46);
const v24 = new C15();
FuzzerInjectionPoint(47);
v24.g = v24;
FuzzerInjectionPoint(48);
new C15();
FuzzerInjectionPoint(49);
new C15();
FuzzerInjectionPoint(50);
class C27 extends f0 {

    static {
FuzzerInjectionPoint(52);
        try { this(); } catch (e) {}
FuzzerInjectionPoint(53);
        const v30 = v24.f;
FuzzerInjectionPoint(54);
        try { v30.toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(55);
        const v32 = { ...v13, ...this, [v13]: this };
FuzzerInjectionPoint(56);
        [];
FuzzerInjectionPoint(57);
    }

    c = f0;

    static #d = C15;

    static n(a35, a36, a37, a38) {
FuzzerInjectionPoint(61);
        Object.defineProperty(v11, 10, { writable: true, configurable: true, enumerable: true, get: f0, set: f0 });
FuzzerInjectionPoint(62);
        return a36;
FuzzerInjectionPoint(63);
    }

    1073741823 = f0;

    b = v13;

    static #c;

}
FuzzerInjectionPoint(68);
const v39 = new C27();
FuzzerInjectionPoint(69);
const v40 = new C27();
FuzzerInjectionPoint(70);
v40[6];
FuzzerInjectionPoint(71);
const v42 = new C27();
FuzzerInjectionPoint(72);
v42.b;
FuzzerInjectionPoint(73);
class C46 {

}
FuzzerInjectionPoint(75);
C46.prototype = C46;
FuzzerInjectionPoint(76);
const v47 = [90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(77);
try { v47.push(C46); } catch (e) {}
FuzzerInjectionPoint(78);
function f49() {
FuzzerInjectionPoint(79);
    const v50 = C15[3495072137];
FuzzerInjectionPoint(80);
    v50 ?? v50;
FuzzerInjectionPoint(81);
    -1.0 * -1.0;
FuzzerInjectionPoint(82);
    const v57 = [v50,v50];
FuzzerInjectionPoint(83);
    const v59 = Reflect.apply(v47.slice, v39, v57);
FuzzerInjectionPoint(84);
    const v60 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(85);
    try { v60.every(v59); } catch (e) {}
FuzzerInjectionPoint(86);
    const v62 = v60.filter;
FuzzerInjectionPoint(87);
    try { new v62(v47); } catch (e) {}
FuzzerInjectionPoint(88);
    for (let v64 = 0; v64 < 5; v64++) {
FuzzerInjectionPoint(89);
        -v64;
FuzzerInjectionPoint(90);
        v64 - v64;
FuzzerInjectionPoint(91);
        const v67 = v64 != v64;
FuzzerInjectionPoint(92);
        v67 && v67;
FuzzerInjectionPoint(93);
        const v70 = new Float64Array();
FuzzerInjectionPoint(94);
        v70.__proto__ = Uint32Array;
FuzzerInjectionPoint(95);
        function F71(a73) {
FuzzerInjectionPoint(96);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(97);
        }
FuzzerInjectionPoint(98);
        const v76 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(99);
        new Float32Array(F71, ...v76, 4096);
FuzzerInjectionPoint(100);
        function F78(a80, a81, a82) {
FuzzerInjectionPoint(101);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(102);
        }
FuzzerInjectionPoint(103);
        v67 && v67;
FuzzerInjectionPoint(104);
    }
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
f49();
FuzzerInjectionPoint(107);
f49();
FuzzerInjectionPoint(108);
%OptimizeMaglevOnNextCall(f49);
FuzzerInjectionPoint(109);
f49();