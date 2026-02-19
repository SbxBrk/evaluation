
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775807,9007199254740990];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v5 = "p" + v3;
FuzzerInjectionPoint(5);
        const v9 = new Uint16Array("p", Int16Array.name);
FuzzerInjectionPoint(6);
        v9[3] = v9;
FuzzerInjectionPoint(7);
        v0[v5] = v3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f13(a14, a15) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(16);
    v10();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v12.toString = f13;
FuzzerInjectionPoint(19);
class C17 extends Set {

    [v12] = v12;

}