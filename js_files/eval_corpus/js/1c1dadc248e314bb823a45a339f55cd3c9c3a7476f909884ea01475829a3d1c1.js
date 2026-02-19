
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    [-865879.4747004735];
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v2.at();
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        [v2[v4]];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = new Uint8ClampedArray();
FuzzerInjectionPoint(9);
    v8[0] = v8;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v9 = f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(15);
function f13(a14, a15) {
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(v9);
FuzzerInjectionPoint(17);
    v9();
FuzzerInjectionPoint(18);
    return a15;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
v12.toString = f13;
FuzzerInjectionPoint(21);
class C17 extends Set {

    [v12] = v12;

}