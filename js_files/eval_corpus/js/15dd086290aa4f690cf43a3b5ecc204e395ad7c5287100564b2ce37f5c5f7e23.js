
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    Math.log();
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        let v5 = v3[v4];
FuzzerInjectionPoint(6);
        v5++;
FuzzerInjectionPoint(7);
        [v5];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f12(a13, a14) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(16);
    v8();
FuzzerInjectionPoint(17);
    return a14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v11.toString = f12;
FuzzerInjectionPoint(20);
class C16 extends Set {

    [v11] = v11;

}