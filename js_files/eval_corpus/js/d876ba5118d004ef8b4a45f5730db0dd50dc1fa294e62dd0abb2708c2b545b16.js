
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const t2 = C0.constructor;
FuzzerInjectionPoint(4);
const v2 = t2();
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
            a4[v5] = v5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    } catch(e6) {
FuzzerInjectionPoint(11);
        e6.stack;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3.call(v2);