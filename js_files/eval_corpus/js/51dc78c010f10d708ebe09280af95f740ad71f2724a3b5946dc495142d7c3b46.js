
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = ([4,-61572,9,1957989437,1073741824,128,-2])[0];
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
        const v5 = v3 + v4;
FuzzerInjectionPoint(5);
        function F6(a8, a9) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        new F6(1e-15, v5);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
const v12 = f1();
FuzzerInjectionPoint(14);
const v14 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f15(a16, a17) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(17);
    v12();
FuzzerInjectionPoint(18);
    return a16;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v14.toString = f15;
FuzzerInjectionPoint(21);
class C19 extends Set {

    [v14] = v14;

}