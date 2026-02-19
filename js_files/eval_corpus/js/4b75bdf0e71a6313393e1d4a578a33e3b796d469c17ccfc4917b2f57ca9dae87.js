
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/[Oa\D(?:a?)?]/usgi;
FuzzerInjectionPoint(2);
/[a+?\u0060?]/md;
FuzzerInjectionPoint(3);
/ma\sc/udsi;
FuzzerInjectionPoint(4);
const v3 = /\P{Any}/vy;
FuzzerInjectionPoint(5);
v3.b = v3;
FuzzerInjectionPoint(6);
/[\d-z]/mg;
FuzzerInjectionPoint(7);
[1073741824,4294967296,2147483647];
FuzzerInjectionPoint(8);
function F9(a11) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = new F9();
FuzzerInjectionPoint(12);
v12.h = v12;
FuzzerInjectionPoint(13);
Uint16Array.prototype = Uint16Array;
FuzzerInjectionPoint(14);
for (const v17 of "execution") {
FuzzerInjectionPoint(15);
    ("async")?.charCodeAt;
FuzzerInjectionPoint(16);
    gc("async");
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
for (let i = 0; i < 1000; i++) {
FuzzerInjectionPoint(19);
    const v29 = {

        9: -62202n,

        b: v12,

        p(a26, a27, a28) {
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    0 < 3;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
class C32 {

}
FuzzerInjectionPoint(29);
C32.e = C32;
FuzzerInjectionPoint(30);
class C33 {

    constructor(a35, a36) {
FuzzerInjectionPoint(32);
        const v37 = this.constructor;
FuzzerInjectionPoint(33);
        try { new v37(); } catch (e) {}
FuzzerInjectionPoint(34);
    }

}
FuzzerInjectionPoint(36);
new C33();