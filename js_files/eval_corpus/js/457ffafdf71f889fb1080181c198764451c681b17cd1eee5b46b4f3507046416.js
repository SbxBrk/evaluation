
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 extends f0 {

}
FuzzerInjectionPoint(6);
const v5 = new C4();
FuzzerInjectionPoint(7);
f0 = v5;
FuzzerInjectionPoint(8);
let {"b":v7,"c":v8,"e":v9,} = v5;