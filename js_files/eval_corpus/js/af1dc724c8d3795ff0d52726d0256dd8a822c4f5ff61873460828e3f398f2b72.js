
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        let v3 = v1[v2];
FuzzerInjectionPoint(5);
        v3++;
FuzzerInjectionPoint(6);
        v3--;
FuzzerInjectionPoint(7);
        [v3];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f11(a12, a13) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(16);
    v7();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v10.toString = f11;
FuzzerInjectionPoint(19);
class C15 extends Set {

    [v10] = v10;

}