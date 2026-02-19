
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    set d(a5) {
FuzzerInjectionPoint(3);
        /^xxx$/mdvgi;
FuzzerInjectionPoint(4);
        /\p{Script=Greek}/vg;
FuzzerInjectionPoint(5);
        /a+b|c/dgiy;
FuzzerInjectionPoint(6);
    }

    #e;

    static 16;

    static n(a10, a11) {
FuzzerInjectionPoint(10);
        a11.prototype = a11;
FuzzerInjectionPoint(11);
    }

    static #valueOf(a13, a14) {
FuzzerInjectionPoint(13);
        let v12 = this;
FuzzerInjectionPoint(14);
        v12 **= "some";
FuzzerInjectionPoint(15);
        let v15;
FuzzerInjectionPoint(16);
        try { v15 = new a14("h", v12, a14); } catch (e) {}
FuzzerInjectionPoint(17);
        v15 = "some";
FuzzerInjectionPoint(18);
        "some" << Infinity;
FuzzerInjectionPoint(19);
        super.h;
FuzzerInjectionPoint(20);
        return "some";
FuzzerInjectionPoint(21);
    }

    ["h"];

    [Infinity];

}
FuzzerInjectionPoint(25);
new C3();
FuzzerInjectionPoint(26);
new C3();
FuzzerInjectionPoint(27);
new C3();
FuzzerInjectionPoint(28);
new Int16Array(256);
FuzzerInjectionPoint(29);
new Float64Array(3);
FuzzerInjectionPoint(30);
new BigInt64Array(13);
FuzzerInjectionPoint(31);
function f33(a34) {
FuzzerInjectionPoint(32);
    try { a34.toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(33);
    const v44 = {

        __proto__: a34,

        e: "undefined",

        3: "63515",

        d: "-1",

        f: "63515",

        c: "-1",

        [a34]: "-1",

        b: "-1",

        set h(a37) {
FuzzerInjectionPoint(43);
            const v38 = %WasmStruct();
FuzzerInjectionPoint(44);
            [-3.0,-9.102780779204994e+307,-Infinity];
FuzzerInjectionPoint(45);
            [-2.220446049250313e-16,-1e-15,0.0,1000000000.0,383.8761975828452,-1.527137363143222e+308,906714.176678502,-967.9455336179166,-3.0,8.564984977185887];
FuzzerInjectionPoint(46);
            [0.24298232327679492,-267610.97893258,-500.813033201075,333863.90180804697,-1.7976931348623157e+308];
FuzzerInjectionPoint(47);
            new WeakSet();
FuzzerInjectionPoint(48);
        },

    };
FuzzerInjectionPoint(50);
    return v44;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
const v45 = f33("63515");
FuzzerInjectionPoint(53);
const v46 = f33("undefined");
FuzzerInjectionPoint(54);
const v47 = f33("-1");
FuzzerInjectionPoint(55);
const v48 = ["-1",v47];
FuzzerInjectionPoint(56);
const v49 = ["63515",v46,f33];
FuzzerInjectionPoint(57);
const v50 = [v45,v48,v49,v49];
FuzzerInjectionPoint(58);
try { v50.flat(); } catch (e) {}
FuzzerInjectionPoint(59);
class C52 {

    ["-1"] = v49;

    #n(a54, a55) {
FuzzerInjectionPoint(62);
        a55 < v48 ? a55 : v48;
FuzzerInjectionPoint(63);
        ("undefined").length;
FuzzerInjectionPoint(64);
        new Float64Array();
FuzzerInjectionPoint(65);
        class C60 {

        }
FuzzerInjectionPoint(67);
        new C60();
FuzzerInjectionPoint(68);
        return v50;
FuzzerInjectionPoint(69);
    }

    c = "63515";

    static set d(a63) {
FuzzerInjectionPoint(72);
        const v64 = a63 << this;
FuzzerInjectionPoint(73);
        Object.defineProperty(v48, v50, { writable: true, configurable: true, enumerable: true, set: f33 });
FuzzerInjectionPoint(74);
        super[a63] = v64;
FuzzerInjectionPoint(75);
        f33("undefined");
FuzzerInjectionPoint(76);
    }

}
FuzzerInjectionPoint(78);
C52.prototype = C52;
FuzzerInjectionPoint(79);
const v66 = new C52();
FuzzerInjectionPoint(80);
v66.c = v66;
FuzzerInjectionPoint(81);
const v67 = new C52();
FuzzerInjectionPoint(82);
v67.b = v67;
FuzzerInjectionPoint(83);
const v68 = new C52();
FuzzerInjectionPoint(84);
const v69 = v68?.__defineGetter__;
FuzzerInjectionPoint(85);
try { v69(f33, v47); } catch (e) {}