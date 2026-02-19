
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2 != v2;
FuzzerInjectionPoint(5);
        const v4 = v1[v2];
FuzzerInjectionPoint(6);
        function f5(a6, a7) {
FuzzerInjectionPoint(7);
            return v4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v8 = f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
const v11 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f12(a13, a14) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v8);
FuzzerInjectionPoint(17);
    v8();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
v11.toString = f12;
FuzzerInjectionPoint(20);
class C16 extends Set {

    [v11] = v11;

}