
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v4 = v2[v3];
FuzzerInjectionPoint(5);
        const v5 = { arguments: v4 };
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f9(a10, a11) {
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(v6);
FuzzerInjectionPoint(14);
    v6();
FuzzerInjectionPoint(15);
    return a10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v8.toString = f9;
FuzzerInjectionPoint(18);
class C13 extends Set {

    [v8] = v8;

}