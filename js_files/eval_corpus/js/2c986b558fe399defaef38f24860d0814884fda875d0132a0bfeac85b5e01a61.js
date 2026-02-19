
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        const v5 = new Uint8Array();
FuzzerInjectionPoint(5);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
            const v7 = 3083 % v6;
FuzzerInjectionPoint(7);
            function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
                return v1;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            v5[v7];
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    } catch(e13) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    let [v14] = v1;
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
const v17 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(20);
function f18(a19, a20) {
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(v15);
FuzzerInjectionPoint(22);
    v15();
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
v17.toString = f18;
FuzzerInjectionPoint(25);
class C22 extends Set {

    [v17] = v17;

}