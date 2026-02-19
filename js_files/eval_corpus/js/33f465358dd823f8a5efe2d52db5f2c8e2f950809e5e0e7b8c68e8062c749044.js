
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9007199254740992,2147483649,1073741823,-4294967297,0,65536,1015476210];
FuzzerInjectionPoint(2);
const v1 = [1818879480,5,-128,60329,1493041997,7,-359801467,536870889,7,-9223372036854775808];
FuzzerInjectionPoint(3);
const v2 = [268435439,4096,0,9007199254740991,7];
FuzzerInjectionPoint(4);
class C3 {

    p(a5) {
FuzzerInjectionPoint(6);
        throw this;
FuzzerInjectionPoint(7);
        this.a = a5;
FuzzerInjectionPoint(8);
        throw v2;
FuzzerInjectionPoint(9);
        return v2;
FuzzerInjectionPoint(10);
    }

    static #m(a8) {
FuzzerInjectionPoint(12);
        try {
FuzzerInjectionPoint(13);
            super.log2(this);
FuzzerInjectionPoint(14);
        } catch(e10) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        ({ a: -4294967295 }).d;
FuzzerInjectionPoint(17);
        return a8;
FuzzerInjectionPoint(18);
    }

    constructor(a15) {
FuzzerInjectionPoint(20);
        const v18 = new Proxy(this, {});
FuzzerInjectionPoint(21);
        v18[3953648775];
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
const v20 = new C3();
FuzzerInjectionPoint(25);
const v21 = new C3();
FuzzerInjectionPoint(26);
const v22 = new C3();
FuzzerInjectionPoint(27);
function F23(a25, a26, a27, a28) {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    this.f = v21;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v29 = new F23(C3, C3, v20, v0);
FuzzerInjectionPoint(32);
new F23(v2, v29, v21, v2);
FuzzerInjectionPoint(33);
new F23(v0, C3, v21, v1);
FuzzerInjectionPoint(34);
class C32 extends F23 {

    n(a34, a35) {
FuzzerInjectionPoint(36);
        try {
FuzzerInjectionPoint(37);
            function F36(a38, a39) {
FuzzerInjectionPoint(38);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(39);
                const v40 = a38.constructor;
FuzzerInjectionPoint(40);
                try { v40(this, this); } catch (e) {}
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            function f42() {
FuzzerInjectionPoint(43);
                function f45(a46) {
FuzzerInjectionPoint(44);
                    const v47 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(45);
                    const v48 = [536870912,4];
FuzzerInjectionPoint(46);
                    Math.log2(v48 >> 63891);
FuzzerInjectionPoint(47);
                    v47.b = v47;
FuzzerInjectionPoint(48);
                    return v48;
FuzzerInjectionPoint(49);
                }
FuzzerInjectionPoint(50);
                f45(-4294967295);
FuzzerInjectionPoint(51);
                return f42;
FuzzerInjectionPoint(52);
            }
FuzzerInjectionPoint(53);
            f42();
FuzzerInjectionPoint(54);
            a34.reduce(v20);
FuzzerInjectionPoint(55);
        } catch(e56) {
FuzzerInjectionPoint(56);
        }
FuzzerInjectionPoint(57);
        let v57;
FuzzerInjectionPoint(58);
        try { v57 = a35(a35, v29, a35); } catch (e) {}
FuzzerInjectionPoint(59);
        return v57;
FuzzerInjectionPoint(60);
    }

    [v22];

    [v1];

    static #g;

    static #b;

}
FuzzerInjectionPoint(66);
new C32();
FuzzerInjectionPoint(67);
const v59 = new C32();
FuzzerInjectionPoint(68);
new C32();
FuzzerInjectionPoint(69);
function f61() {
FuzzerInjectionPoint(70);
    function f62() {
FuzzerInjectionPoint(71);
        function f65(a66, a67, a68) {
FuzzerInjectionPoint(72);
            const v69 = -a66;
FuzzerInjectionPoint(73);
            v69 < v69;
FuzzerInjectionPoint(74);
            return f65;
FuzzerInjectionPoint(75);
        }
FuzzerInjectionPoint(76);
        f65(4);
FuzzerInjectionPoint(77);
        const v72 = ("minor")[4];
FuzzerInjectionPoint(78);
        v72.codePointAt(v72);
FuzzerInjectionPoint(79);
        function f74(a75, a76) {
FuzzerInjectionPoint(80);
            a75[9] = a76;
FuzzerInjectionPoint(81);
            a75.includes(a76, f74);
FuzzerInjectionPoint(82);
            return f74;
FuzzerInjectionPoint(83);
        }
FuzzerInjectionPoint(84);
        return f61;
FuzzerInjectionPoint(85);
    }
FuzzerInjectionPoint(86);
    f62();
FuzzerInjectionPoint(87);
    return f62();
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
f61();
FuzzerInjectionPoint(90);
const v81 = f61();
FuzzerInjectionPoint(91);
%OptimizeMaglevOnNextCall(f61);
FuzzerInjectionPoint(92);
class C83 extends F23 {

    h = v59;

    #d = v1;

    static #e = f61;

}
FuzzerInjectionPoint(97);
new C83();
FuzzerInjectionPoint(98);
const v85 = new C83();
FuzzerInjectionPoint(99);
new C83();
FuzzerInjectionPoint(100);
class C88 {

    g;

    h = "1073741823";

    123;

    c = -4.221877022850638;

}
FuzzerInjectionPoint(106);
f61();
FuzzerInjectionPoint(107);
gc();
FuzzerInjectionPoint(108);
v0 === C3 ? v0 : C3;
FuzzerInjectionPoint(109);
try { v85.create(v81); } catch (e) {}