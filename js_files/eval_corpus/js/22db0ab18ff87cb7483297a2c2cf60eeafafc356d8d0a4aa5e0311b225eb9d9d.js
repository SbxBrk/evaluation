
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [55815,-1616141841,256,9007199254740991,5];
FuzzerInjectionPoint(2);
const v1 = [-11,-8,-12895,-268435456,-9007199254740991,1024];
FuzzerInjectionPoint(3);
const v2 = [5,10,2,23992,-40113,50030,-1,-676794688,-4294967295];
FuzzerInjectionPoint(4);
class C3 {

    static c = v0;

    [v1] = v2;

    1 = v0;

    static #m(a5) {
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
function f7() {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function F8(a10, a11) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
class C14 {

    valueOf(a16, a17) {
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v18 = [537437.812836813];
FuzzerInjectionPoint(21);
const v21 = /abc?/musg;
FuzzerInjectionPoint(22);
const v22 = /W/dsgi;
FuzzerInjectionPoint(23);
const v23 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(24);
function f24() {
FuzzerInjectionPoint(25);
    536870887 & "xGJ2";
FuzzerInjectionPoint(26);
    Math.hypot("9");
FuzzerInjectionPoint(27);
    "xGJ2" ^ -2147483648;
FuzzerInjectionPoint(28);
    ~"9";
FuzzerInjectionPoint(29);
    return C14;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
function f32(a33, a34) {
FuzzerInjectionPoint(32);
    function f35(a36, a37) {
FuzzerInjectionPoint(33);
        const t32 = "xGJ2";
FuzzerInjectionPoint(34);
        delete t32[10000];
FuzzerInjectionPoint(35);
        new WeakMap();
FuzzerInjectionPoint(36);
        return C14;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    a33.constructor = f35;
FuzzerInjectionPoint(39);
    a33.toStringTag = a33;
FuzzerInjectionPoint(40);
    a34.a = a34;
FuzzerInjectionPoint(41);
    const v43 = a33.flags;
FuzzerInjectionPoint(42);
    const v44 = {

        apply: f35,

        call: f35,

        construct: f35,

        deleteProperty: f35,

        get: f35,

        getOwnPropertyDescriptor: f24,

        getPrototypeOf: f24,

        has: f24,

        isExtensible: f7,

        ownKeys: f35,

        preventExtensions: f35,

        set: f35,

        setPrototypeOf: f35,

    };
FuzzerInjectionPoint(57);
    new Proxy(v18, v44);
FuzzerInjectionPoint(58);
    v43 >= v43;
FuzzerInjectionPoint(59);
    a33.flags;
FuzzerInjectionPoint(60);
    a33.dotAll = a33;
FuzzerInjectionPoint(61);
    const v51 = {

        105: a33,

        ...v22,

        __proto__: v22,

        f: 1,

        maxByteLength: -1856185337,

        p(a50) {
FuzzerInjectionPoint(68);
            super.d ||= a50;
FuzzerInjectionPoint(69);
            return a33;
FuzzerInjectionPoint(70);
        },

    };
FuzzerInjectionPoint(72);
    const v52 = v51[105];
FuzzerInjectionPoint(73);
    function f53() {
FuzzerInjectionPoint(74);
        return -1856185337;
FuzzerInjectionPoint(75);
    }
FuzzerInjectionPoint(76);
    function f54(a55) {
FuzzerInjectionPoint(77);
        function f56() {
FuzzerInjectionPoint(78);
            function f57() {
FuzzerInjectionPoint(79);
                [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(80);
                for (let v59 = 0; v59 < 5; v59++) {
FuzzerInjectionPoint(81);
                }
FuzzerInjectionPoint(82);
            }
FuzzerInjectionPoint(83);
        }
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    Object.defineProperty(v52, "a", { configurable: true, get: f53, set: f54 });
FuzzerInjectionPoint(86);
    const v60 = v52.constructor;
FuzzerInjectionPoint(87);
    v60.$_;
FuzzerInjectionPoint(88);
    try { new v60(v51, v43); } catch (e) {}
FuzzerInjectionPoint(89);
    function F63(a65, a66, a67) {
FuzzerInjectionPoint(90);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(91);
    }
FuzzerInjectionPoint(92);
    F63.toString();
FuzzerInjectionPoint(93);
    const v69 = new F63(v22, v22);
FuzzerInjectionPoint(94);
    v69.f;
FuzzerInjectionPoint(95);
    const v71 = v69.constructor;
FuzzerInjectionPoint(96);
    new v71(-1856185337, -1856185337, a33);
FuzzerInjectionPoint(97);
    const v73 = new v71(v52, v52, v69);
FuzzerInjectionPoint(98);
    v73.a = v73;
FuzzerInjectionPoint(99);
    const v74 = new F63(v21, a34, v21);
FuzzerInjectionPoint(100);
    function f75() {
FuzzerInjectionPoint(101);
    }
FuzzerInjectionPoint(102);
    function f76(a77) {
FuzzerInjectionPoint(103);
    }
FuzzerInjectionPoint(104);
    Object.defineProperty(v74, "c", { configurable: true, enumerable: true, get: f75, set: f76 });
FuzzerInjectionPoint(105);
    v74.c = v74;
FuzzerInjectionPoint(106);
}
FuzzerInjectionPoint(107);
try { f32.call(); } catch (e) {}
FuzzerInjectionPoint(108);
Object.defineProperty(f32, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(109);
f32(v22, v22);
FuzzerInjectionPoint(110);
f32(v21, f32);
FuzzerInjectionPoint(111);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(112);
f32(v23, v21);