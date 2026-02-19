
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [12,10000,-389361236];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = {};
FuzzerInjectionPoint(6);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
        const v6 = v4[v5];
FuzzerInjectionPoint(9);
        function* f7(a8, a9) {
FuzzerInjectionPoint(10);
            v3 >= v6;
FuzzerInjectionPoint(11);
            yield v4;
FuzzerInjectionPoint(12);
            return a9;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        f7();
FuzzerInjectionPoint(15);
        [v6];
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v16 = { g: v0, b: undefined, ...C1 };
FuzzerInjectionPoint(18);
    try { Symbol(); } catch (e) {}
FuzzerInjectionPoint(19);
    for (const v19 of v0) {
FuzzerInjectionPoint(20);
        [[v19]];
FuzzerInjectionPoint(21);
        [,v19,v19,v19];
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f2;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v23 = f2();
FuzzerInjectionPoint(26);
f2();
FuzzerInjectionPoint(27);
const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(28);
function f27(a28, a29) {
FuzzerInjectionPoint(29);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(30);
    v23();
FuzzerInjectionPoint(31);
    return a28;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
v26.toString = f27;
FuzzerInjectionPoint(34);
class C31 extends Set {

    [v26] = v26;

}