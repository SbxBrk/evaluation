
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v6 = {

        [536870887n](a4, a5) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 extends f1 {

}
FuzzerInjectionPoint(10);
const v8 = new C7();
FuzzerInjectionPoint(11);
const v9 = v8[536870887];
FuzzerInjectionPoint(12);
const v10 = v8.__defineSetter__;
FuzzerInjectionPoint(13);
try { JSON.parse(v9, v10); } catch (e) {}