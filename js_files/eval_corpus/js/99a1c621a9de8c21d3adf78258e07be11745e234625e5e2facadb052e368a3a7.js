
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v11 = {

        p(a4, a5) {
FuzzerInjectionPoint(4);
            return d8.test.FastCAPI.prototype.test_wasm_memory(136);
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    try { v11.p(Set, f2, v11, v11, 136); } catch (e) {}
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
const v14 = f2();
FuzzerInjectionPoint(12);
const v15 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(13);
function f16(a17, a18) {
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(15);
    v14();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v15.toString = f16;
FuzzerInjectionPoint(18);
class C20 extends Set {

    [v15] = v15;

}