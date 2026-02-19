
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -1024;
FuzzerInjectionPoint(4);
    this.a = -1024;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
function f6(a7, a8) {
FuzzerInjectionPoint(10);
    a8.b = a8;
FuzzerInjectionPoint(11);
    a8?.__defineGetter__;
FuzzerInjectionPoint(12);
    const v15 = {

        d: v3,

        1073741824: v5,

        set f(a11) {
FuzzerInjectionPoint(16);
            [-2,-256,-10,512];
FuzzerInjectionPoint(17);
            [9007199254740992,5476,536870887,1000];
FuzzerInjectionPoint(18);
            [10000,15,-9,-1947889755,6];
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    v15[1073741824] = v15;
FuzzerInjectionPoint(22);
    v15[1073741824];
FuzzerInjectionPoint(23);
    return v15;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f6(v4, v4);
FuzzerInjectionPoint(26);
try { Math.expm1(); } catch (e) {}
FuzzerInjectionPoint(27);
let v21 = 2147483649;
FuzzerInjectionPoint(28);
-2.220446049250313e-16 % v21;
FuzzerInjectionPoint(29);
const v24 = (-1529775328) ** -2.220446049250313e-16;
FuzzerInjectionPoint(30);
v24 ** v3;
FuzzerInjectionPoint(31);
const v26 = v21++;
FuzzerInjectionPoint(32);
const v27 = f6(v4, v5);
FuzzerInjectionPoint(33);
function f28(a29, a30) {
FuzzerInjectionPoint(34);
    const v34 = {

        __proto__: v5,

        d: a30,

        get h() {
FuzzerInjectionPoint(38);
            delete this[470];
FuzzerInjectionPoint(39);
            a30[1];
FuzzerInjectionPoint(40);
        },

        4294967295: a29,

        f: v27,

    };
FuzzerInjectionPoint(44);
    v34[2629] = v34;
FuzzerInjectionPoint(45);
    return v34;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
class C35 {

}
FuzzerInjectionPoint(49);
try { new C35(v3); } catch (e) {}
FuzzerInjectionPoint(50);
function f37(a38, a39, a40) {
FuzzerInjectionPoint(51);
    const v51 = {

        set b(a42) {
FuzzerInjectionPoint(53);
            let v43;
FuzzerInjectionPoint(54);
            try { v43 = v26(); } catch (e) {}
FuzzerInjectionPoint(55);
            v43 ?? v43;
FuzzerInjectionPoint(56);
            const v45 = f28 ?? f28;
FuzzerInjectionPoint(57);
            v45 ?? v45;
FuzzerInjectionPoint(58);
            SharedArrayBuffer.b = SharedArrayBuffer;
FuzzerInjectionPoint(59);
            const v48 = {};
FuzzerInjectionPoint(60);
            try { v48.propertyIsEnumerable(v24); } catch (e) {}
FuzzerInjectionPoint(61);
        },

    };
FuzzerInjectionPoint(63);
    return v51;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
const v53 = f37(f37, f37, f37(f37, f37, C35));
FuzzerInjectionPoint(66);
for (let v54 = 0; v54 < 5; v54++) {
FuzzerInjectionPoint(67);
    v54 / v54;
FuzzerInjectionPoint(68);
    let v56 = 0;
FuzzerInjectionPoint(69);
    do {
FuzzerInjectionPoint(70);
        v53.b = v4;
FuzzerInjectionPoint(71);
        v56++;
FuzzerInjectionPoint(72);
    } while (v56 < 9)
FuzzerInjectionPoint(73);
}