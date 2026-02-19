
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F1();
FuzzerInjectionPoint(5);
const v6 = [654443041,127,9,6,64,-7,6];
FuzzerInjectionPoint(6);
const v10 = new Set();
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    v10.delete();
FuzzerInjectionPoint(9);
    let [v13] = v10;
FuzzerInjectionPoint(10);
    const v20 = {

        p(a15, a16) {
FuzzerInjectionPoint(12);
            a15.constructor;
FuzzerInjectionPoint(13);
            a16 << a16;
FuzzerInjectionPoint(14);
            a15.e = a15;
FuzzerInjectionPoint(15);
            let v19 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(16);
            return v19;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    const v21 = f11.__lookupGetter__;
FuzzerInjectionPoint(20);
    try { v21(v6); } catch (e) {}
FuzzerInjectionPoint(21);
    const v23 = f11.valueOf();
FuzzerInjectionPoint(22);
    try { ("p").codePointAt(v23); } catch (e) {}
FuzzerInjectionPoint(23);
    const v26 = v20["p"]("p", "p");
FuzzerInjectionPoint(24);
    try { v26.valueOf(); } catch (e) {}
FuzzerInjectionPoint(25);
    const v28 = v26.valueOf();
FuzzerInjectionPoint(26);
    v28 | v28;
FuzzerInjectionPoint(27);
    const v30 = v26.dotAll;
FuzzerInjectionPoint(28);
    v30 ?? v30;
FuzzerInjectionPoint(29);
    class C32 {

    }
FuzzerInjectionPoint(31);
    new C32();
FuzzerInjectionPoint(32);
    return f11;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v34 = f11();
FuzzerInjectionPoint(35);
f11();
FuzzerInjectionPoint(36);
const v36 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(37);
v36.multiline;
FuzzerInjectionPoint(38);
function f38(a39, a40) {
FuzzerInjectionPoint(39);
    a39 ?? a39;
FuzzerInjectionPoint(40);
    %OptimizeFunctionOnNextCall(v34);
FuzzerInjectionPoint(41);
    v34();
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
new f38();
FuzzerInjectionPoint(44);
v36.toString = f38;
FuzzerInjectionPoint(45);
class C44 extends Set {

    [v36] = v36;

}