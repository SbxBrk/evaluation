
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9.270841482061105e+307,1.0,1000000.0,-1e-15,5.504775753422074,-9.166265650917946,738.3401124244986,0.909276242233988,1000000000.0,703742.9688897708];
FuzzerInjectionPoint(2);
class C1 {

    toString(a3, a4) {
FuzzerInjectionPoint(4);
        v0[2549];
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C1();
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(10);
        Math.ceil(!v8);
FuzzerInjectionPoint(11);
        v6.toString(C1, v6);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(18);
f7();