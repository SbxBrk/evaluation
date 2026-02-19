
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = undefined;
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        v3[v4];
FuzzerInjectionPoint(6);
        v2--;
FuzzerInjectionPoint(7);
        function f7() {
FuzzerInjectionPoint(8);
            for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f7();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v12 = {

        [127](a11) {
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return f1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v13 = f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
const v16 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
function f17(a18, a19) {
FuzzerInjectionPoint(23);
    %OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(24);
    v13();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
v16.toString = f17;
FuzzerInjectionPoint(27);
class C21 extends Set {

    [v16] = v16;

}