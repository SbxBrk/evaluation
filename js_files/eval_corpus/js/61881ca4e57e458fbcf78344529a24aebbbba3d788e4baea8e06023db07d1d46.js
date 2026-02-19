
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v11 = {

        p(a3, a4) {
FuzzerInjectionPoint(4);
            const v6 = new ArrayBuffer(a3, ArrayBuffer);
FuzzerInjectionPoint(5);
            const v8 = new DataView(v6);
FuzzerInjectionPoint(6);
            let v9;
FuzzerInjectionPoint(7);
            try { v9 = v8.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(8);
            v8.getInt32(v9);
FuzzerInjectionPoint(9);
            return v8;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    try { v11.p(Set, Set, v11, v11); } catch (e) {}
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
function f16(a17, a18) {
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(20);
    v13();
FuzzerInjectionPoint(21);
    return a17;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
v15.toString = f16;
FuzzerInjectionPoint(24);
class C20 extends Set {

    [v15] = v15;

}