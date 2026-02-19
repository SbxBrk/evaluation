
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = %WasmArray();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v12 = {

        p(a4, a5) {
FuzzerInjectionPoint(5);
            let v6 = 0;
FuzzerInjectionPoint(6);
            v6--;
FuzzerInjectionPoint(7);
            while (v6 < 10) {
FuzzerInjectionPoint(8);
                try { v0(v6, v6); } catch (e) {}
FuzzerInjectionPoint(9);
                v6++;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return a4;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v12["p"]();
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v15 = f2();
FuzzerInjectionPoint(18);
v15.call();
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