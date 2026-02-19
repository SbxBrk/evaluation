
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = 8;
FuzzerInjectionPoint(4);
    this.e = 8;

}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
function F6(a8) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    this.g = a8;

    this.b = v3;
FuzzerInjectionPoint(13);
    this.f = a8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v9 = new F6(v4);
FuzzerInjectionPoint(16);
const v10 = new F6(F6);
FuzzerInjectionPoint(17);
new F6(v3);
FuzzerInjectionPoint(18);
new Int32Array(573);
FuzzerInjectionPoint(19);
try { v9(Int32Array, 573, Int32Array); } catch (e) {}
FuzzerInjectionPoint(20);
new Float64Array(10);
FuzzerInjectionPoint(21);
new BigUint64Array(64);
FuzzerInjectionPoint(22);
new Uint8ClampedArray(0);
FuzzerInjectionPoint(23);
new Float64Array(3904);

new Uint32Array(1858);
FuzzerInjectionPoint(25);
const v32 = new BigUint64Array();
FuzzerInjectionPoint(26);
class C34 {

    constructor(a36, a37) {
FuzzerInjectionPoint(28);
    }

}
FuzzerInjectionPoint(30);
v32.__proto__ = C34;

const v38 = new C34(C34, C34);
FuzzerInjectionPoint(32);
v10.f;
FuzzerInjectionPoint(33);
[127,4096,8,268435456,952105999,-54257,-7,-128,-2];

const v42 = [-891396520];
FuzzerInjectionPoint(35);
[60194,2147483647,1073741824];
FuzzerInjectionPoint(36);
try { v38.n(Float64Array); } catch (e) {}
FuzzerInjectionPoint(37);
function f45(a46) {
FuzzerInjectionPoint(38);
    const v49 = {

        f: a46,

        4: a46,

        __proto__: v4,

        ...v42,

        h: 573,

        a: BigUint64Array,

        [-4294967295](a48) {
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    v49[65536] = v49;
FuzzerInjectionPoint(49);
    return v49;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f45(C34);
FuzzerInjectionPoint(52);
f45();
FuzzerInjectionPoint(53);
%OptimizeFunctionOnNextCall(f45);
FuzzerInjectionPoint(54);
f45();
FuzzerInjectionPoint(55);
[2.2382557858024164e+307,-3.1486796532599345e+307,1000000.0,-305.3430429173918,1000000000000.0,-441121.9968713613,-8.800639632516411,-2.220446049250313e-16];
FuzzerInjectionPoint(56);
[4294967296,64,-268435456,129,512,2083638636,9007199254740992,4,1034550994,0];