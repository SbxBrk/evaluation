
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i4, i5] = (() => {
FuzzerInjectionPoint(3);
            0 % 0;
FuzzerInjectionPoint(4);
            return [15, 0];
FuzzerInjectionPoint(5);
        })();

        i4 !== (i4 % i5), i5;

        ) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v13 = f0();
FuzzerInjectionPoint(13);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
function f16(a17, a18) {
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(16);
    v13();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
v15.toString = f16;
FuzzerInjectionPoint(19);
class C20 extends Set {

    [v15] = v15;

}