
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    v1[1] = v1;
FuzzerInjectionPoint(4);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(5);
        const v3 = v1[v2];
FuzzerInjectionPoint(6);
        function f4(a5, a6) {
FuzzerInjectionPoint(7);
            return f4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        ([v3]).flat()[0];
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f14(a15, a16) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(18);
    v10();
FuzzerInjectionPoint(19);
    return a15;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v13.toString = f14;
FuzzerInjectionPoint(22);
class C18 extends Set {

    [v13] = v13;

}