
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
new Float64Array(1598146476);
FuzzerInjectionPoint(5);
const v6 = [1.0];
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v8 = [536870912,4];
FuzzerInjectionPoint(8);
    v8[7] = v8;
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
        let v9 = undefined;
FuzzerInjectionPoint(11);
        v9 ?? v9;
FuzzerInjectionPoint(12);
        v9 = v6;
FuzzerInjectionPoint(13);
    } catch(e11) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v12 = new Array();
FuzzerInjectionPoint(16);
    try { v12.forEach(v1); } catch (e) {}
FuzzerInjectionPoint(17);
    const v14 = v8[7];
FuzzerInjectionPoint(18);
    v14[0] = v14;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f7();
FuzzerInjectionPoint(21);
f7();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(23);
f7();