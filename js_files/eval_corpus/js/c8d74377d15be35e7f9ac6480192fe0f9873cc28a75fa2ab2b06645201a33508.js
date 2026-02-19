
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #c = "valueOf";

    static b = "valueOf";

    [4.0] = -2;

}
FuzzerInjectionPoint(6);
C3.length = C3;
FuzzerInjectionPoint(7);
new C3();
FuzzerInjectionPoint(8);
C3[4];
FuzzerInjectionPoint(9);
C3[4] = C3;
FuzzerInjectionPoint(10);
try { new Float32Array("valueOf", Float32Array, -2); } catch (e) {}
FuzzerInjectionPoint(11);
try {
FuzzerInjectionPoint(12);
const t0 = 5;
FuzzerInjectionPoint(13);
new t0(5, 5, 4.0);
FuzzerInjectionPoint(14);
} catch (e) {}
FuzzerInjectionPoint(15);
3121 + 3121;
FuzzerInjectionPoint(16);
try { BigInt64Array(5, 4.0); } catch (e) {}
FuzzerInjectionPoint(17);
new BigInt64Array(3121);
FuzzerInjectionPoint(18);
new Uint8Array(16);
FuzzerInjectionPoint(19);
11405 % 11405;
FuzzerInjectionPoint(20);
[-10];
FuzzerInjectionPoint(21);
class C23 {

}
FuzzerInjectionPoint(23);
const v24 = new C23("asyncIterator", 0.9987684019330763);
FuzzerInjectionPoint(24);
v24.length = v24;
FuzzerInjectionPoint(25);
v24.g = v24;
FuzzerInjectionPoint(26);
const v25 = new C23();
FuzzerInjectionPoint(27);
function f26(a27, a28) {
FuzzerInjectionPoint(28);
    try { a27.isPrototypeOf(a27); } catch (e) {}
FuzzerInjectionPoint(29);
    function f30() {
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v32 = new Map();
FuzzerInjectionPoint(32);
    try { v32.values(); } catch (e) {}
FuzzerInjectionPoint(33);
    const v34 = [v32,Map,v32];
FuzzerInjectionPoint(34);
    v34[1] = v34;
FuzzerInjectionPoint(35);
    const v35 = [v34,v34,Map,v34,v34];
FuzzerInjectionPoint(36);
    v35[1] = v35;
FuzzerInjectionPoint(37);
    const v36 = [v35,v35];
FuzzerInjectionPoint(38);
    const v38 = v34 && /0s4L/usy;
FuzzerInjectionPoint(39);
    Math.LN2 = Math;
FuzzerInjectionPoint(40);
    Math.log2(v38);
FuzzerInjectionPoint(41);
    [f30,Map,v36,~v38,v34];
FuzzerInjectionPoint(42);
    a27[16] = a27;
FuzzerInjectionPoint(43);
    a28[16];
FuzzerInjectionPoint(44);
    a28[16] = a28;
FuzzerInjectionPoint(45);
    const v44 = {};
FuzzerInjectionPoint(46);
    v44.e = v44;
FuzzerInjectionPoint(47);
    v44.h = v44;
FuzzerInjectionPoint(48);
    return v44;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
const v45 = f26(v24, v25);
FuzzerInjectionPoint(51);
class C46 {

    constructor(a48, a49) {
FuzzerInjectionPoint(53);
        const v50 = this.e(a48, this);
FuzzerInjectionPoint(54);
        v50.e = v50;
FuzzerInjectionPoint(55);
        f26(this, v45);
FuzzerInjectionPoint(56);
        %OptimizeFunctionOnNextCall(f26);
FuzzerInjectionPoint(57);
    }

    e = f26;

}
FuzzerInjectionPoint(60);
new C46(v45, v45);
FuzzerInjectionPoint(61);
new C46(v24);