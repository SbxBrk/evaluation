
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    a3.length = a3;
FuzzerInjectionPoint(4);
    const v19 = {

        set g(a5) {
FuzzerInjectionPoint(6);
            gc();
FuzzerInjectionPoint(7);
        },

        d: a3,

        p(a9, a10) {
FuzzerInjectionPoint(10);
            try { this.d(); } catch (e) {}
FuzzerInjectionPoint(11);
            new a10();
FuzzerInjectionPoint(12);
            try {
FuzzerInjectionPoint(13);
            const t0 = "major";
FuzzerInjectionPoint(14);
            t0();
FuzzerInjectionPoint(15);
            } catch (e) {}
FuzzerInjectionPoint(16);
            gc({ execution: "async", type: "major" });
FuzzerInjectionPoint(17);
            return WeakMap;
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    return v19;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2(f2).p(f2, WeakMap);
FuzzerInjectionPoint(23);
class C22 {

}
FuzzerInjectionPoint(25);
const v24 = new Int8Array();
FuzzerInjectionPoint(26);
function f25() {
FuzzerInjectionPoint(27);
    const v26 = {};
FuzzerInjectionPoint(28);
    v26.value;
FuzzerInjectionPoint(29);
    v24[255] &&= v26;
FuzzerInjectionPoint(30);
    return f25;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v28 = f25();
FuzzerInjectionPoint(33);
v28.prototype;
FuzzerInjectionPoint(34);
f25();
FuzzerInjectionPoint(35);
const v32 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(36);
function f33(a34, a35) {
FuzzerInjectionPoint(37);
    a34 ?? a34;
FuzzerInjectionPoint(38);
    a35 ?? a35;
FuzzerInjectionPoint(39);
    %OptimizeFunctionOnNextCall(v28);
FuzzerInjectionPoint(40);
    v28();
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
v32.toString = f33;
FuzzerInjectionPoint(43);
class C39 extends Set {

    [v32] = v32;

}