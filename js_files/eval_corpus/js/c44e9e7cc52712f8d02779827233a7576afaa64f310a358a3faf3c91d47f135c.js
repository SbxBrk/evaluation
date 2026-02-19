
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775807,9007199254740990];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
new C1();
FuzzerInjectionPoint(5);
class C6 {

}
FuzzerInjectionPoint(7);
const v8 = new Set();
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    let [v10] = v8;
FuzzerInjectionPoint(10);
    const v21 = {

        p(a12, a13) {
FuzzerInjectionPoint(12);
            const v14 = this.__lookupGetter__;
FuzzerInjectionPoint(13);
            v14.bind(this);
FuzzerInjectionPoint(14);
            try { v14(v0); } catch (e) {}
FuzzerInjectionPoint(15);
            const v17 = a13[0];
FuzzerInjectionPoint(16);
            try { v17.toLowerCase(); } catch (e) {}
FuzzerInjectionPoint(17);
            const v19 = v17[0];
FuzzerInjectionPoint(18);
            try { v19.small(); } catch (e) {}
FuzzerInjectionPoint(19);
        },

    };
FuzzerInjectionPoint(21);
    let v22;
FuzzerInjectionPoint(22);
    try { v22 = v21.p(); } catch (e) {}
FuzzerInjectionPoint(23);
    const v24 = [v22,1000000.0,"p",C6,v22];
FuzzerInjectionPoint(24);
    ~([]).lastIndexOf();
FuzzerInjectionPoint(25);
    v24[128] = v21;
FuzzerInjectionPoint(26);
    const v28 = v21["p"]("p", "p");
FuzzerInjectionPoint(27);
    try { v28(); } catch (e) {}
FuzzerInjectionPoint(28);
    return f9;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v30 = f9();
FuzzerInjectionPoint(31);
f9();
FuzzerInjectionPoint(32);
const v32 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(33);
function f33(a34, a35) {
FuzzerInjectionPoint(34);
    %OptimizeFunctionOnNextCall(v30);
FuzzerInjectionPoint(35);
    v30();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
v32.toString = f33;
FuzzerInjectionPoint(38);
class C37 extends Set {

    [v32] = v32;

}