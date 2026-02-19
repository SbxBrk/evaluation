
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v3 = undefined;
FuzzerInjectionPoint(3);
    let v6 = 4096 & (v3 >>= 13);
FuzzerInjectionPoint(4);
    v6++;
FuzzerInjectionPoint(5);
    const t3 = 13;
FuzzerInjectionPoint(6);
    t3.b = (4.0 / v6) << v3;
FuzzerInjectionPoint(7);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f14(a15, a16) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(16);
    v11();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v13.toString = f14;
FuzzerInjectionPoint(19);
class C18 extends Set {

    [v13] = v13;

}