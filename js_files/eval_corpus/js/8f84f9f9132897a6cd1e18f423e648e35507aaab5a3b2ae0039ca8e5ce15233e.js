
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [665973.4921035869,-0.0];
FuzzerInjectionPoint(2);
class C1 {

    static #m(a3) {
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C1();
FuzzerInjectionPoint(7);
const v5 = new C1();
FuzzerInjectionPoint(8);
const v6 = [2139227652,-36437,1285733948,-1185268744,10,-531381855,-1073741824,10,-38295618];
FuzzerInjectionPoint(9);
function F7(a9, a10) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f11() {
FuzzerInjectionPoint(13);
    for (const v12 in v0) {
FuzzerInjectionPoint(14);
        try {
FuzzerInjectionPoint(15);
            v6.clz32();
FuzzerInjectionPoint(16);
        } catch(e14) {
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v16 = new Int32Array(v5, Int32Array);
FuzzerInjectionPoint(20);
    const v17 = v16.length;
FuzzerInjectionPoint(21);
    v17 < v17;
FuzzerInjectionPoint(22);
    return f11;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const t23 = f11();
FuzzerInjectionPoint(25);
t23();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(27);
f11();