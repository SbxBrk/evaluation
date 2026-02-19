
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Date();
FuzzerInjectionPoint(2);
new Float32Array(255);
FuzzerInjectionPoint(3);
new Uint8ClampedArray(7);
FuzzerInjectionPoint(4);
/7(?: foo )/mvgy;
FuzzerInjectionPoint(5);
/va$z((?:a+)?)/vsy;
FuzzerInjectionPoint(6);
/U[a-zA-Z0-9]/vsi;
FuzzerInjectionPoint(7);
const v17 = 1000000.0 & 1000000.0;
FuzzerInjectionPoint(8);
const v21 = Date();
FuzzerInjectionPoint(9);
function f22(a23, a24, a25) {
FuzzerInjectionPoint(10);
    a23 - a25;
FuzzerInjectionPoint(11);
    a25 !== a25;
FuzzerInjectionPoint(12);
    const v28 = {

        __proto__: v21,

        f: a25,

        c: a25,

        h: a23,

        ...Date,

        e: a23,

        b: 0.7456210437860027,

        g: 1e-15,

        f: a25,

        ...Date,

    };
FuzzerInjectionPoint(24);
    v17.c = v28;
FuzzerInjectionPoint(25);
    return v28;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f22(1000000.0, 0.7456210437860027, 1000000.0);
FuzzerInjectionPoint(28);
f22(8.376885275915637, -790.0774331957936, 0.11980433823693404);
FuzzerInjectionPoint(29);
f22(0.7456210437860027, 8.376885275915637);
FuzzerInjectionPoint(30);
class C32 {

}
FuzzerInjectionPoint(32);
class C33 {

}
FuzzerInjectionPoint(34);
function f37(a38, a39, a40) {
FuzzerInjectionPoint(35);
    const v42 = {

        257: C33,

        6: Map,

        1073741824: C32,

        [982628288n]: Int8Array,

        e: 10,

        ...a38,

    };
FuzzerInjectionPoint(43);
    return v42;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f37(982628288n, f37, Int8Array);
FuzzerInjectionPoint(46);
function f44() {
FuzzerInjectionPoint(47);
    -(-1000.0);
FuzzerInjectionPoint(48);
    const v49 = {

        d: -1000.0,

        set c(a48) {
FuzzerInjectionPoint(51);
        },

    };
FuzzerInjectionPoint(53);
    new Uint8Array(5);
FuzzerInjectionPoint(54);
    const v55 = new C33("-5");
FuzzerInjectionPoint(55);
    const t54 = v55.constructor;
FuzzerInjectionPoint(56);
    new t54(1000);
FuzzerInjectionPoint(57);
    return v49;
FuzzerInjectionPoint(58);
}
FuzzerInjectionPoint(59);
class C58 extends f44 {

    c = 8.376885275915637;

    d = f44;

}
FuzzerInjectionPoint(63);
const v59 = new C58();
FuzzerInjectionPoint(64);
new C58();
FuzzerInjectionPoint(65);
const v64 = new Int8Array(156);
FuzzerInjectionPoint(66);
const v65 = v64[1766];
FuzzerInjectionPoint(67);
Object.defineProperty(v59, 2, { configurable: true, get: f44 });
FuzzerInjectionPoint(68);
v59[0.7456210437860027];
FuzzerInjectionPoint(69);
/(x)(x)(x)\1*/msgi.constructor;
FuzzerInjectionPoint(70);
new Date();
FuzzerInjectionPoint(71);
function f74() {
FuzzerInjectionPoint(72);
    const v78 = {

        816: -9223372036854775808,

        get d() {
FuzzerInjectionPoint(75);
            return -1000000000000.0;
FuzzerInjectionPoint(76);
        },

        __proto__: -1000000000000.0,

    };
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
f74();
FuzzerInjectionPoint(81);
gc({});
FuzzerInjectionPoint(82);
class C82 {

}
FuzzerInjectionPoint(84);
let v83;
FuzzerInjectionPoint(85);
try { v83 = v65.toString(); } catch (e) {}
FuzzerInjectionPoint(86);
7 >>> v83;