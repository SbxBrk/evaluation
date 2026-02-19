
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
const v5 = [-4294967295n];
FuzzerInjectionPoint(3);
const v6 = [v5];
FuzzerInjectionPoint(4);
const v7 = v6[0];
FuzzerInjectionPoint(5);
const v8 = [-4294967295n,v6,v6,22389n,v5];
FuzzerInjectionPoint(6);
-1.7976931348623157e+308 / -1.7976931348623157e+308;
FuzzerInjectionPoint(7);
function F13(a15, a16, a17) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    const v18 = this?.constructor;
FuzzerInjectionPoint(10);
    try { new v18(a15, a16, a15); } catch (e) {}
FuzzerInjectionPoint(11);
    a17 === a17;
FuzzerInjectionPoint(12);
    this.e = a16;
FuzzerInjectionPoint(13);
    this.d = v6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v21 = new F13(v5, v5, -4294967295n);
FuzzerInjectionPoint(16);
v21.b = v21;
FuzzerInjectionPoint(17);
const v22 = new F13(v6, v6, v21);
FuzzerInjectionPoint(18);
v22.e = v22;
FuzzerInjectionPoint(19);
const v23 = new F13(v5, v8, v22);
FuzzerInjectionPoint(20);
v22.length = 1;
FuzzerInjectionPoint(21);
v23.d = v23;
FuzzerInjectionPoint(22);
v21[1000.0] -= Infinity;
FuzzerInjectionPoint(23);
v23.f = 1000.0;
FuzzerInjectionPoint(24);
v7[223] -= Infinity;
FuzzerInjectionPoint(25);
v1[42];
FuzzerInjectionPoint(26);
function f29() {
FuzzerInjectionPoint(27);
    return Infinity;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
class C30 {

}
FuzzerInjectionPoint(31);
function f32(a33, a34) {
FuzzerInjectionPoint(32);
    a33--;
FuzzerInjectionPoint(33);
    let v36 = a33 ?? a33;
FuzzerInjectionPoint(34);
    v36++;
FuzzerInjectionPoint(35);
    const v38 = a34 ?? a34;
FuzzerInjectionPoint(36);
    v38 / v38;
FuzzerInjectionPoint(37);
    const v40 = v38 ?? v38;
FuzzerInjectionPoint(38);
    v40 - v40;
FuzzerInjectionPoint(39);
    const v42 = {

        [a33]: a33,

        d: WeakSet,

        [WeakSet]: a34,

        [a34]: WeakSet,

        b: v7,

    };
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
const v45 = new Uint8Array(255);
FuzzerInjectionPoint(48);
v45.find(f32);