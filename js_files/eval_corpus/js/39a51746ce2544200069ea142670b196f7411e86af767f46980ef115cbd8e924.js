
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        let v3 = new WebAssembly.Tag({parameters: ["f32", "i32"]});
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Int8Array[1] = Int8Array;
FuzzerInjectionPoint(7);
    const v10 = {

        p(a8, a9) {
FuzzerInjectionPoint(9);
            return f1;
FuzzerInjectionPoint(10);
        },

        e: "i9U",

        f: f1,

        2433: "i9U",

    };
FuzzerInjectionPoint(15);
    v10[2433];
FuzzerInjectionPoint(16);
    const v12 = v10[2433];
FuzzerInjectionPoint(17);
    v12[2] = v12;
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const t19 = f1();
FuzzerInjectionPoint(21);
const v14 = t19();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(23);
let v15 = 160;
FuzzerInjectionPoint(24);
v15++;
FuzzerInjectionPoint(25);
const v18 = new Int32Array(v15);
FuzzerInjectionPoint(26);
1000000.0 % 1000000.0;
FuzzerInjectionPoint(27);
%VerifyType(v14);
FuzzerInjectionPoint(28);
v18["values"]();
FuzzerInjectionPoint(29);
const v24 = ("values").__proto__;
FuzzerInjectionPoint(30);
try { v24.trimLeft(); } catch (e) {}
FuzzerInjectionPoint(31);
28246 << 28246;
FuzzerInjectionPoint(32);
let v30 = -1.7976931348623157e+308;
FuzzerInjectionPoint(33);
const v31 = -v30;
FuzzerInjectionPoint(34);
let v32 = Math.random();
FuzzerInjectionPoint(35);
Math.hypot(v30);
FuzzerInjectionPoint(36);
v30--;
FuzzerInjectionPoint(37);
v30 || 28246;
FuzzerInjectionPoint(38);
let v36 = 28246 + v31;
FuzzerInjectionPoint(39);
const v37 = Math.tan(1000000.0);
FuzzerInjectionPoint(40);
const v38 = f1();
FuzzerInjectionPoint(41);
v38.d = v38;
FuzzerInjectionPoint(42);
let v39 = 4.0;
FuzzerInjectionPoint(43);
function f41(a42, a43) {
FuzzerInjectionPoint(44);
    a42.e = a42;
FuzzerInjectionPoint(45);
    a43 * a43;
FuzzerInjectionPoint(46);
    const v54 = {

        [-2]: a42,

        h: -2.0,

        __proto__: a42,

        set e(a46) {
FuzzerInjectionPoint(51);
        },

        a: v37,

        b: -2.0,

        f: Int32Array,

        m(a49, a50) {
FuzzerInjectionPoint(56);
            this.sinh();
FuzzerInjectionPoint(57);
            Math.atan2(-2.0, -2.0);
FuzzerInjectionPoint(58);
            return -2.0;
FuzzerInjectionPoint(59);
        },

        e: a42,

        c: -2.0,

    };
FuzzerInjectionPoint(63);
    v54.b = v54;
FuzzerInjectionPoint(64);
    return v54;
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
f41.e = f41;
FuzzerInjectionPoint(67);
class C55 {

}
FuzzerInjectionPoint(69);
try { new C55(); } catch (e) {}
FuzzerInjectionPoint(70);
function f57() {
FuzzerInjectionPoint(71);
    /0foo(?<!bar)baz\p{gc=Nd}a{12z}/dsgiy;
FuzzerInjectionPoint(72);
    const v59 = /a[bc]d/mudsgiy;
FuzzerInjectionPoint(73);
    /Dxyz?z\1\2(a(?:\1(b\1\2))\2)\1/mudgiy;
FuzzerInjectionPoint(74);
    return v59;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
try { f57(); } catch (e) {}
FuzzerInjectionPoint(77);
C55.toString = f57;
FuzzerInjectionPoint(78);
function f62(a63, a64) {
FuzzerInjectionPoint(79);
    const v65 = { __proto__: C55 };
FuzzerInjectionPoint(80);
    v36 = 13;
FuzzerInjectionPoint(81);
    let v66 = "is";
FuzzerInjectionPoint(82);
    let v67;
FuzzerInjectionPoint(83);
    try { v67 = v65[v66](v30, a64, v66, v66, v66); } catch (e) {}
FuzzerInjectionPoint(84);
    v65.__proto__ = v67;
FuzzerInjectionPoint(85);
    ({"a":v32,"g":f57,"h":v66,...v39} = v24);
FuzzerInjectionPoint(86);
    const v68 = v65.toString();
FuzzerInjectionPoint(87);
    v68 & v68;
FuzzerInjectionPoint(88);
}
FuzzerInjectionPoint(89);
const v70 = f41(f41, -2.0);
FuzzerInjectionPoint(90);
v70.a;
FuzzerInjectionPoint(91);
f41(v70, -2.0);
FuzzerInjectionPoint(92);
f41(v39, -2.0);
FuzzerInjectionPoint(93);
class C77 {

    o(a79) {
FuzzerInjectionPoint(95);
        const t94 = "name";
FuzzerInjectionPoint(96);
        t94[this] **= a79;
FuzzerInjectionPoint(97);
    }

}
FuzzerInjectionPoint(99);
Array.fromAsync([-1.0]);
FuzzerInjectionPoint(100);
try { new gc(); } catch (e) {}
FuzzerInjectionPoint(101);
gc();