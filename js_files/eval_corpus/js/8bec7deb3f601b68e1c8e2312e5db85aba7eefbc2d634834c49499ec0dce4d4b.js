
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v4 = [-1589333413,9007199254740992];
FuzzerInjectionPoint(2);
const v5 = [10000,-1624167139,-1519891859,-65536,3,-4,-1];
FuzzerInjectionPoint(3);
function F6(a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    this.constructor;
FuzzerInjectionPoint(6);
    this.a = WeakMap;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F6.d = F6;
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
    let v12 = -163530867;
FuzzerInjectionPoint(11);
    v12++;
FuzzerInjectionPoint(12);
    const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(13);
    let v15 = 4294967296;
FuzzerInjectionPoint(14);
    v15++;
FuzzerInjectionPoint(15);
    const v18 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(16);
    const v19 = v18.valueOf();
FuzzerInjectionPoint(17);
    try { v19.apply(v19, v18); } catch (e) {}
FuzzerInjectionPoint(18);
    try { v19(v15); } catch (e) {}
FuzzerInjectionPoint(19);
    const v22 = typeof 2.0;
FuzzerInjectionPoint(20);
    try { v22.valueOf(); } catch (e) {}
FuzzerInjectionPoint(21);
    v22 === "number";
FuzzerInjectionPoint(22);
    v4 ||= v14;
FuzzerInjectionPoint(23);
    const v26 = [v19,v15];
FuzzerInjectionPoint(24);
    const v29 = {

        [v22]: v26,

        g: v4,

        1073741824: 1.7889171390932558e+308,

        a: F6,

        h: v18,

        valueOf(a28) {
FuzzerInjectionPoint(31);
            %VerifyType(v4);
FuzzerInjectionPoint(32);
            return v5;
FuzzerInjectionPoint(33);
        },

    };
FuzzerInjectionPoint(35);
    v29.g = v29;
FuzzerInjectionPoint(36);
    for (let v30 = 0; v30 < 5; v30++) {
FuzzerInjectionPoint(37);
        [v14[v30],v12,v14];
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    return f11;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
class C33 extends WeakMap {

    static [v4];

}
FuzzerInjectionPoint(44);
C33.name;
FuzzerInjectionPoint(45);
new C33();
FuzzerInjectionPoint(46);
new C33();
FuzzerInjectionPoint(47);
f11();
FuzzerInjectionPoint(48);
f11();
FuzzerInjectionPoint(49);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(50);
f11();