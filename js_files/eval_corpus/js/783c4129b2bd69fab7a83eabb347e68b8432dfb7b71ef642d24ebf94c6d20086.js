
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function F2() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = new F2();
FuzzerInjectionPoint(9);
let v5 = 0;
FuzzerInjectionPoint(10);
while (v5 != 30271) {
FuzzerInjectionPoint(11);
    v4 || C1;
FuzzerInjectionPoint(12);
    v5++;
FuzzerInjectionPoint(13);
}