
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3) {
FuzzerInjectionPoint(3);
        ("async").codePointAt();
FuzzerInjectionPoint(4);
        const v7 = { execution: "async" };
FuzzerInjectionPoint(5);
        v7.flavor = C1;
FuzzerInjectionPoint(6);
        gc(v7);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C1(-1815373223);
FuzzerInjectionPoint(10);
const v10 = [-11,-668309914,-9007199254740992,-1790729686,256,5];
FuzzerInjectionPoint(11);
const v11 = [536870889,129,31460,2147483647,-16,64,-46222,1000,268435439,65536];
FuzzerInjectionPoint(12);
function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(13);
    function f17() {
FuzzerInjectionPoint(14);
        const v18 = a13.constructor;
FuzzerInjectionPoint(15);
        v18.fromAsync(v18);
FuzzerInjectionPoint(16);
        return f17;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    const v20 = f17();
FuzzerInjectionPoint(19);
    f17();
FuzzerInjectionPoint(20);
    const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(21);
    function f24(a25, a26) {
FuzzerInjectionPoint(22);
        v20();
FuzzerInjectionPoint(23);
        return a26;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    v23.toString = f24;
FuzzerInjectionPoint(26);
    class C28 extends Set {

        [v23] = v23;

    }
FuzzerInjectionPoint(29);
    return a15;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f12(v11);
FuzzerInjectionPoint(32);
f12(v11);
FuzzerInjectionPoint(33);
f12(v10);