
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = undefined;
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v1--;
FuzzerInjectionPoint(5);
        const v4 = [v1,v1,v1,v1];
FuzzerInjectionPoint(6);
        try { v4.every(v2); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v7 = f0();
FuzzerInjectionPoint(12);
const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f10(a11, a12) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v7);
FuzzerInjectionPoint(15);
    v7();
FuzzerInjectionPoint(16);
    return a11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v9.toString = f10;
FuzzerInjectionPoint(19);
class C14 extends Set {

    [v9] = v9;

}