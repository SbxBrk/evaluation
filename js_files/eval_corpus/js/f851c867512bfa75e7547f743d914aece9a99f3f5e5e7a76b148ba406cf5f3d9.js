
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(x)(x)(x)\3/y;
FuzzerInjectionPoint(2);
const v1 = /o/mdsg;
FuzzerInjectionPoint(3);
/5a\bc/mudsgi;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
[v0,v1];
FuzzerInjectionPoint(7);
const v10 = new Set();
FuzzerInjectionPoint(8);
function f11() {
FuzzerInjectionPoint(9);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(10);
        Uint8Array[3083 % v14];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let [v17] = v10;
FuzzerInjectionPoint(13);
    const v23 = {

        p(a19, a20) {
FuzzerInjectionPoint(15);
            const v21 = a20[0];
FuzzerInjectionPoint(16);
            v21 ?? v21;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    const v25 = v23["p"]("p", "p");
FuzzerInjectionPoint(20);
    try { v25.valueOf(); } catch (e) {}
FuzzerInjectionPoint(21);
    class C27 {

    }
FuzzerInjectionPoint(23);
    return f11;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v28 = f11();
FuzzerInjectionPoint(26);
f11();
FuzzerInjectionPoint(27);
const v30 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(28);
function f31(a32, a33) {
FuzzerInjectionPoint(29);
    %OptimizeFunctionOnNextCall(v28);
FuzzerInjectionPoint(30);
    v28();
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v30.toString = f31;
FuzzerInjectionPoint(33);
class C35 extends Set {

    [v30] = v30;

}