
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 2.27331490354521e+306;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
const t0 = "create";
FuzzerInjectionPoint(5);
t0(true);
FuzzerInjectionPoint(6);
} catch (e) {}
FuzzerInjectionPoint(7);
let v7 = 129;
FuzzerInjectionPoint(8);
v7--;
FuzzerInjectionPoint(9);
const v9 = Array(v7);
FuzzerInjectionPoint(10);
v9.e = v9;
FuzzerInjectionPoint(11);
const v10 = [0];
FuzzerInjectionPoint(12);
class C11 {

    static {
FuzzerInjectionPoint(14);
        const v13 = v10.__proto__;
FuzzerInjectionPoint(15);
        try { v13.reduce(1000000.0, v10, v7, this, this); } catch (e) {}
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v15 = [1000000.0];
FuzzerInjectionPoint(19);
let v17;
FuzzerInjectionPoint(20);
try { v17 = ("dNd").lastIndexOf(true); } catch (e) {}
FuzzerInjectionPoint(21);
~v17;
FuzzerInjectionPoint(22);
const t20 = "dNd";
FuzzerInjectionPoint(23);
t20[2699094064] -= v15;
FuzzerInjectionPoint(24);
class C20 {

    constructor(a22, a23, a24) {
FuzzerInjectionPoint(26);
        a22.toWellFormed();
FuzzerInjectionPoint(27);
    }

    static {
FuzzerInjectionPoint(29);
        let v27;
FuzzerInjectionPoint(30);
        try { v27 = this(); } catch (e) {}
FuzzerInjectionPoint(31);
        v27 ?? v27;
FuzzerInjectionPoint(32);
        let v29;
FuzzerInjectionPoint(33);
        try { v29 = v15(); } catch (e) {}
FuzzerInjectionPoint(34);
        v29 ?? v29;
FuzzerInjectionPoint(35);
        v29 ?? v29;
FuzzerInjectionPoint(36);
    }

    c = 1000000.0;

    m(a33) {
FuzzerInjectionPoint(39);
        super.h;
FuzzerInjectionPoint(40);
    }

    #a;

    get c() {
FuzzerInjectionPoint(43);
    }

    static set d(a37) {
FuzzerInjectionPoint(45);
    }

}
FuzzerInjectionPoint(47);
const v38 = C20.prototype;
FuzzerInjectionPoint(48);
const v39 = new C20("create");
FuzzerInjectionPoint(49);
const v40 = v39.constructor;
FuzzerInjectionPoint(50);
try { new v40(v2, "create", true); } catch (e) {}
FuzzerInjectionPoint(51);
const v42 = new C20("create", "reverse", v39);
FuzzerInjectionPoint(52);
function F43() {
FuzzerInjectionPoint(53);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v45 = new C20("reverse", v42, v39);
FuzzerInjectionPoint(56);
try { v45.propertyIsEnumerable(v38); } catch (e) {}
FuzzerInjectionPoint(57);
function f47() {
FuzzerInjectionPoint(58);
    function F48(a50, a51) {
FuzzerInjectionPoint(59);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    return F48.toString();
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
try { f47(); } catch (e) {}
FuzzerInjectionPoint(64);
const v54 = /J5((\xed\xa0\x80))\x02/mdvsy;
FuzzerInjectionPoint(65);
v54.h = v54;
FuzzerInjectionPoint(66);
const v56 = new Uint8ClampedArray();
FuzzerInjectionPoint(67);
v56.toString = f47;
FuzzerInjectionPoint(68);
function f57(a58, a59) {
FuzzerInjectionPoint(69);
    class C60 {

    }
FuzzerInjectionPoint(71);
    const v61 = new C60();
FuzzerInjectionPoint(72);
    v61.constructor;
FuzzerInjectionPoint(73);
    return a59;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
f57();
FuzzerInjectionPoint(76);
f57();
FuzzerInjectionPoint(77);
f57();
FuzzerInjectionPoint(78);
const v66 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(84);
v66.constructor;
FuzzerInjectionPoint(85);
gc();
FuzzerInjectionPoint(86);
const v71 = ([1.34385512559144e+308,0.3542602326917308,-2.220446049250313e-16,-1000000000.0,-1000000.0,NaN,-1.414092136432923e+307,-8.628707824734406,Infinity]).keys();
FuzzerInjectionPoint(87);
try { v71.filter(); } catch (e) {}