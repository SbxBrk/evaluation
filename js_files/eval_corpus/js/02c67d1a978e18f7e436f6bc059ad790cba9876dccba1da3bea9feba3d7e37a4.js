
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3450;
FuzzerInjectionPoint(2);
const v2 = new Uint32Array(v0);
FuzzerInjectionPoint(3);
new Float64Array(7);
FuzzerInjectionPoint(4);
new Float64Array(5);
FuzzerInjectionPoint(5);
const v10 = new BigInt64Array(129);
FuzzerInjectionPoint(6);
function f12() {
FuzzerInjectionPoint(7);
    const v18 = {

        ..."dxEGB",

        set f(a15) {
FuzzerInjectionPoint(10);
            f12();
FuzzerInjectionPoint(11);
            %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(12);
            f12();
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    const v19 = v18[1];
FuzzerInjectionPoint(16);
    v19.codePointAt(v19);
FuzzerInjectionPoint(17);
    return v18;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v22 = (7).flags;
FuzzerInjectionPoint(20);
function F23(a25, a26, a27) {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    v22.dotAll;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v32 = {

    f: 7,

    [-4294967295](a31) {
FuzzerInjectionPoint(27);
    },

};
FuzzerInjectionPoint(29);
new Uint16Array(129);
FuzzerInjectionPoint(30);
const v36 = v2.__proto__;
FuzzerInjectionPoint(31);
Object.defineProperty(v36, "h", { writable: true, configurable: true, enumerable: true, value: Int8Array });
FuzzerInjectionPoint(32);
v36.h = -4294967295;
FuzzerInjectionPoint(33);
Object.defineProperty(v36, 48, { get: f12, set: f12 });
FuzzerInjectionPoint(34);
new Int8Array(4096);
FuzzerInjectionPoint(35);
v0 ??= 4096;
FuzzerInjectionPoint(36);
constructor.e = 129;
FuzzerInjectionPoint(37);
function F40() {
FuzzerInjectionPoint(38);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(39);
    const v42 = this.constructor;
FuzzerInjectionPoint(40);
    try { new v42(); } catch (e) {}
FuzzerInjectionPoint(41);
    constructor.e = 4;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
new F40();
FuzzerInjectionPoint(44);
const v46 = new Uint16Array();
FuzzerInjectionPoint(45);
function f47() {
FuzzerInjectionPoint(46);
    function f48(a49, a50, a51) {
FuzzerInjectionPoint(47);
        return arguments;
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    const v53 = f48();
FuzzerInjectionPoint(50);
    v53.e = v53;
FuzzerInjectionPoint(51);
    for (let v55 = 0; v55 < 5; v55++) {
FuzzerInjectionPoint(52);
        -Math.pow(Uint8Array, v46);
FuzzerInjectionPoint(53);
        const v60 = `
FuzzerInjectionPoint(54);
            const t53 = {};
FuzzerInjectionPoint(55);
            t53.f = Float64Array;
FuzzerInjectionPoint(56);
            const v62 = {};
FuzzerInjectionPoint(57);
            v62.f = v60;
FuzzerInjectionPoint(58);
            v62.f = Float64Array;
FuzzerInjectionPoint(59);
            v62.h = Uint8Array;
FuzzerInjectionPoint(60);
            const v63 = {};
FuzzerInjectionPoint(61);
            function f64(a65) {
FuzzerInjectionPoint(62);
                try { a65["atan2"](4096); } catch (e) {}
FuzzerInjectionPoint(63);
            }
FuzzerInjectionPoint(64);
            Object.defineProperty(v63, "f", { configurable: true, set: f64 });
FuzzerInjectionPoint(65);
            v63.f = Float64Array;
FuzzerInjectionPoint(66);
            v63.h = Uint8Array;
FuzzerInjectionPoint(67);
            v63.c = v60;
FuzzerInjectionPoint(68);
            const v68 = {};
FuzzerInjectionPoint(69);
            v68.c = v68;
FuzzerInjectionPoint(70);
            v68.f = Float64Array;
FuzzerInjectionPoint(71);
            v68.h = Uint8Array;
FuzzerInjectionPoint(72);
            v68.c = v10;
FuzzerInjectionPoint(73);
        `;
FuzzerInjectionPoint(74);
        eval(v60);
FuzzerInjectionPoint(75);
        let v71 = v55 & 9007199254740990;
FuzzerInjectionPoint(76);
        v71++;
FuzzerInjectionPoint(77);
        const v74 = new BigUint64Array(v53);
FuzzerInjectionPoint(78);
        v74[200];
FuzzerInjectionPoint(79);
    }
FuzzerInjectionPoint(80);
    return v53;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
f47();
FuzzerInjectionPoint(83);
class C77 extends F40 {

}