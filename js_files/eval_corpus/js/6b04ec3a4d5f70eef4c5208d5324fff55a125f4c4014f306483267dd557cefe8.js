
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [127,5,-5,-268435456,65535,-1388030635,2,-4096];
FuzzerInjectionPoint(3);
    const v5 = ("-9").substr();
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C7 extends f6 {

    }
FuzzerInjectionPoint(8);
    const v8 = new C7();
FuzzerInjectionPoint(9);
    const v9 = v8.constructor;
FuzzerInjectionPoint(10);
    const v10 = new v9(v8, v3, f0, v9, v8);
FuzzerInjectionPoint(11);
    const v11 = new C7();
FuzzerInjectionPoint(12);
    const v12 = v11.constructor;
FuzzerInjectionPoint(13);
    const v14 = -9223372036854775808n ^ -9223372036854775808n;
FuzzerInjectionPoint(14);
    class C15 {

    }
FuzzerInjectionPoint(16);
    const v16 = new C15(C15, v14);
FuzzerInjectionPoint(17);
    function F17(a19, a20, a21, a22) {
FuzzerInjectionPoint(18);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    new F17();
FuzzerInjectionPoint(21);
    new v12(f0, "-9", v16, v16);
FuzzerInjectionPoint(22);
    const v25 = v11.constructor;
FuzzerInjectionPoint(23);
    new v25(v9);
FuzzerInjectionPoint(24);
    const v27 = new C7();
FuzzerInjectionPoint(25);
    const t24 = v27.constructor;
FuzzerInjectionPoint(26);
    new t24(f0, v25, v10, v3);
FuzzerInjectionPoint(27);
    function f30() {
FuzzerInjectionPoint(28);
        return v27;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    class C31 extends f30 {

    }
FuzzerInjectionPoint(32);
    new BigInt64Array(v8, v5);
FuzzerInjectionPoint(33);
    return "-9";
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
const v34 = f0(f0, f0);
FuzzerInjectionPoint(36);
const v35 = f0(v34, v34);
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(38);
f0(v35, v34);