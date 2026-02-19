
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[G1a\s]/usgiy;
FuzzerInjectionPoint(2);
const v1 = /\[\]\{\}\(\)\%\^\ /ms;
FuzzerInjectionPoint(3);
const v2 = /wa+?/iy;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v9 = {

        d: v2,

        f: a4,

        [v0]: a4,

        [a5]: a5,

        a: v1,

        [a4]: a4,

        set h(a7) {
FuzzerInjectionPoint(13);
            v0.flags;
FuzzerInjectionPoint(14);
            this.d = a7;
FuzzerInjectionPoint(15);
        },

        ...a5,

    };
FuzzerInjectionPoint(18);
    return v9;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C10 {

}
FuzzerInjectionPoint(22);
class C14 {

    constructor(a16, a17, a18, a19) {
FuzzerInjectionPoint(24);
        (5).toLocaleString();
FuzzerInjectionPoint(25);
    }

}
FuzzerInjectionPoint(27);
const v21 = new C14(C10, 5, C10, C10);
FuzzerInjectionPoint(28);
const t27 = v21.constructor;
FuzzerInjectionPoint(29);
new t27(C10, 9007199254740992n, 9, 9007199254740992n);
FuzzerInjectionPoint(30);
f3(v2, v1);
FuzzerInjectionPoint(31);
f3(v0, v0);
FuzzerInjectionPoint(32);
f3(v0, v0);
FuzzerInjectionPoint(33);
new Uint8ClampedArray(0);
FuzzerInjectionPoint(34);
new Int16Array(263);
FuzzerInjectionPoint(35);
new Uint8ClampedArray(5);
FuzzerInjectionPoint(36);
const t35 = Array(65537);
FuzzerInjectionPoint(37);
t35.length %= ("boolean").length;
FuzzerInjectionPoint(38);
new BigInt64Array(638781084);