
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        const v5 = {};
FuzzerInjectionPoint(4);
        function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
            return f1;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        if (!(null === Date)) {
FuzzerInjectionPoint(8);
            let v11 = 6;
FuzzerInjectionPoint(9);
            const v12 = v11++;
FuzzerInjectionPoint(10);
            let v13 = undefined;
FuzzerInjectionPoint(11);
            const v14 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
            let v15 = -4294967295;
FuzzerInjectionPoint(13);
            [v13,v15] = v14;
FuzzerInjectionPoint(14);
            constructor(constructor, [v12,v12,v12], constructor).Intl;
FuzzerInjectionPoint(15);
            const v20 = {};
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v21 = f1();
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
const v23 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(23);
function f24(a25, a26) {
FuzzerInjectionPoint(24);
    %OptimizeFunctionOnNextCall(v21);
FuzzerInjectionPoint(25);
    v21();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
v23.toString = f24;
FuzzerInjectionPoint(28);
class C28 extends Set {

    [v23] = v23;

}