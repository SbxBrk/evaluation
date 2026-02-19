
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    165;

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        this[Symbol.toStringTag] = C3;
FuzzerInjectionPoint(5);
        this[165];
FuzzerInjectionPoint(6);
        a6 >>> a6;
FuzzerInjectionPoint(7);
        if (a5) {
FuzzerInjectionPoint(8);
            try { ("minor").substring(this, a6); } catch (e) {}
FuzzerInjectionPoint(9);
            gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(10);
        } else {
FuzzerInjectionPoint(11);
            try { this.toJSON(); } catch (e) {}
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
function f18(a19, a20) {
FuzzerInjectionPoint(16);
    let v21;
FuzzerInjectionPoint(17);
    try { v21 = a20(-2.2250738585072014e-308); } catch (e) {}
FuzzerInjectionPoint(18);
    [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921] / (946.0788051493657 << [1.2415723397903414e+308]);
FuzzerInjectionPoint(19);
    return v21;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
C3.toString = f18;
FuzzerInjectionPoint(22);
try { new C3(-186.14458465520704, -3.0); } catch (e) {}
FuzzerInjectionPoint(23);
const v28 = new C3(-186.14458465520704, -3.0);
FuzzerInjectionPoint(24);
v28[165];
FuzzerInjectionPoint(25);
const v30 = new C3(-3.0, -186.14458465520704);
FuzzerInjectionPoint(26);
v30[Symbol.toPrimitive] = f18;
FuzzerInjectionPoint(27);
const v33 = new C3(-2.2250738585072014e-308, -186.14458465520704);
FuzzerInjectionPoint(28);
v33[Symbol.toStringTag] = v28;
FuzzerInjectionPoint(29);
class C36 {

    static {
FuzzerInjectionPoint(31);
        this.a = this;
FuzzerInjectionPoint(32);
        try { new this(); } catch (e) {}
FuzzerInjectionPoint(33);
        const v39 = new C3(-186.14458465520704, -186.14458465520704);
FuzzerInjectionPoint(34);
        this.a = v39;
FuzzerInjectionPoint(35);
        const v40 = typeof -3.0;
FuzzerInjectionPoint(36);
        ("bigint")[5];
FuzzerInjectionPoint(37);
        v40 === "bigint";
FuzzerInjectionPoint(38);
    }

    static g;

    [C3] = C3;

    static [v33];

    [v30] = -186.14458465520704;

    #f = v30;

    static 2748207146;

    static #g;

}
FuzzerInjectionPoint(47);
C36[2748207146] = C36;
FuzzerInjectionPoint(48);
const v44 = new C36();
FuzzerInjectionPoint(49);
const v45 = v44?.constructor;
FuzzerInjectionPoint(50);
try { new v45(); } catch (e) {}
FuzzerInjectionPoint(51);
new C36();
FuzzerInjectionPoint(52);
new C36();
FuzzerInjectionPoint(53);
536870912 + 536870912;
FuzzerInjectionPoint(54);
const v53 = [-Infinity];
FuzzerInjectionPoint(55);
function f54(a55, a56) {
FuzzerInjectionPoint(56);
    const v59 = new Uint8ClampedArray(1450);
FuzzerInjectionPoint(57);
    v59[643] = v59;
FuzzerInjectionPoint(58);
    return 1450;
FuzzerInjectionPoint(59);
}
FuzzerInjectionPoint(60);
v53[Symbol.toPrimitive] = f54;
FuzzerInjectionPoint(61);
const v63 = new Date();
FuzzerInjectionPoint(62);
Date[v63];
FuzzerInjectionPoint(63);
const v66 = Math.clz32(v53);
FuzzerInjectionPoint(64);
v66 + v66;