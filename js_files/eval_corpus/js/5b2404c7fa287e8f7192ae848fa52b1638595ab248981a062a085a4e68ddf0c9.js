
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.0908360950371746,4.0,4.835056287782712e+307,NaN,Infinity];
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
let v5 = [F1,F1];
FuzzerInjectionPoint(6);
class C7 {

}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    do {
FuzzerInjectionPoint(10);
        try { a10(a10, 798851530, C7); } catch (e) {}
FuzzerInjectionPoint(11);
        let v14 = v5++;
FuzzerInjectionPoint(12);
        v14++;
FuzzerInjectionPoint(13);
    } while (0 < 0)
FuzzerInjectionPoint(14);
    const v19 = Array();
FuzzerInjectionPoint(15);
    try { v19.find(f8); } catch (e) {}
FuzzerInjectionPoint(16);
    const v22 = Array();
FuzzerInjectionPoint(17);
    try { a11.forEach(v0); } catch (e) {}
FuzzerInjectionPoint(18);
    v22[103] = -0.0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v25 = f8(F1, f8);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(22);
f8(v25, v25, v5);