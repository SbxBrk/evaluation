
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ["RZWy"];
FuzzerInjectionPoint(2);
const v4 = [v3,v3,v3,v3,v3];
FuzzerInjectionPoint(3);
(["RZWy",v4,v4,"J","J"])[4];
FuzzerInjectionPoint(4);
function f11() {
FuzzerInjectionPoint(5);
    return f11;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v12 = [-2.788471489859754e+305];
FuzzerInjectionPoint(8);
const v13 = [6.282580359395815e+307,5.362750490501087,1.5926202573347826e+306,2.0,2.2250738585072014e-308,-1.7976931348623157e+308,-5.0];
FuzzerInjectionPoint(9);
const v14 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(10);
const v17 = [-4.0,-5.0,-728231.7208226407,-1e-15,8.165136138200752e+306,5.0,-1000000.0];
FuzzerInjectionPoint(11);
const v18 = [-1000000.0];
FuzzerInjectionPoint(12);
const v19 = [-3.514511838138425e+307,-1.7976931348623157e+308,-1.4515033196894892e+308];
FuzzerInjectionPoint(13);
function f21(a22, a23, a24) {
FuzzerInjectionPoint(14);
    const v29 = {

        h: v18,

        ...v14,

        [2]: 268435456,

        c: a24,

        2: a24,

        b: v19,

        a: 268435439,

        set b(a26) {
FuzzerInjectionPoint(23);
        },

        ...v18,

        e: -4,

        [v17]: a22,

        f: 0.0,

        set a(a28) {
FuzzerInjectionPoint(29);
        },

        deleteProperty: f11,

        [v13]: v19,

        g: -1073741824,

        f: a22,

        __proto__: v12,

        a: v18,

        d: 2,

    };
FuzzerInjectionPoint(38);
    return f11;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
("256")[2];
FuzzerInjectionPoint(41);
Set[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(42);
new Int8Array(268435456);
FuzzerInjectionPoint(43);
const v41 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(49);
let v42 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(50);
v42.constructor;
FuzzerInjectionPoint(51);
new Float64Array(1649830064);
FuzzerInjectionPoint(52);
53654417n <= -9007199254740992n;
FuzzerInjectionPoint(53);
function f48() {
FuzzerInjectionPoint(54);
    return "object";
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
f48.d = f48;
FuzzerInjectionPoint(57);
class C53 {

}
FuzzerInjectionPoint(59);
const v54 = new C53();
FuzzerInjectionPoint(60);
class C55 extends C53 {

    [v54] = v54;

    static ["d"];

}
FuzzerInjectionPoint(64);
function f59() {
FuzzerInjectionPoint(65);
}
FuzzerInjectionPoint(66);
function f60() {
FuzzerInjectionPoint(67);
}
FuzzerInjectionPoint(68);
try { f59.forEach(f60); } catch (e) {}
FuzzerInjectionPoint(69);
try { f21(f60, Float64Array, BigUint64Array, f60); } catch (e) {}
FuzzerInjectionPoint(70);
let v63;
FuzzerInjectionPoint(71);
try { v63 = ArrayBuffer.apply(ArrayBuffer, ArrayBuffer); } catch (e) {}
FuzzerInjectionPoint(72);
v63 ?? v63;