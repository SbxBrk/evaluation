
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = -Infinity;
FuzzerInjectionPoint(3);
    const v9 = {

        f: v2,

        [v2]: 5,

        ..."create",

        get b() {
FuzzerInjectionPoint(8);
            const v5 = 5 >> "create";
FuzzerInjectionPoint(9);
            this || v5;
FuzzerInjectionPoint(10);
            ~this;
FuzzerInjectionPoint(11);
            const t1 = "create";
FuzzerInjectionPoint(12);
            t1[-2] = 5;
FuzzerInjectionPoint(13);
            return 5 - v5;
FuzzerInjectionPoint(14);
        },

        e: "create",

        g: v2,

    };
FuzzerInjectionPoint(18);
    return v9;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
function f13() {
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
class C25 {

    static #o(a27, a28) {
FuzzerInjectionPoint(28);
        let v29;
FuzzerInjectionPoint(29);
        try { v29 = a28.isSealed(this, a28, a28); } catch (e) {}
FuzzerInjectionPoint(30);
        super.b |= v29;
FuzzerInjectionPoint(31);
        return a27[Symbol.matchAll];
FuzzerInjectionPoint(32);
    }

    b = -1.743294048835569e+308;

    5;

}
FuzzerInjectionPoint(36);
try { C25.toString(); } catch (e) {}
FuzzerInjectionPoint(37);
new C25();
FuzzerInjectionPoint(38);
new C25();
FuzzerInjectionPoint(39);
new C25();
FuzzerInjectionPoint(40);
function f42(a43, a44, a45) {
FuzzerInjectionPoint(41);
    let v46 = 1.6578715302945435e+308 << a43;
FuzzerInjectionPoint(42);
    v46--;
FuzzerInjectionPoint(43);
    const v48 = v46 >>> 2147483649;
FuzzerInjectionPoint(44);
    function F49() {
FuzzerInjectionPoint(45);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(46);
        function f51(a52) {
FuzzerInjectionPoint(47);
            this.valueOf = a52;
FuzzerInjectionPoint(48);
            delete this.valueOf;
FuzzerInjectionPoint(49);
            return f51;
FuzzerInjectionPoint(50);
        }
FuzzerInjectionPoint(51);
        f51();
FuzzerInjectionPoint(52);
    }
FuzzerInjectionPoint(53);
    new F49();
FuzzerInjectionPoint(54);
    for (const v57 in this) {
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    const v58 = { [-65537]: v48 };
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
try { f42(2147483649, 1.6578715302945435e+308, "9007199254740990"); } catch (e) {}
FuzzerInjectionPoint(59);
f42();
FuzzerInjectionPoint(60);
%OptimizeFunctionOnNextCall(f42);
FuzzerInjectionPoint(61);
f42();