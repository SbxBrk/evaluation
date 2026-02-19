
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    if (null !== -1e-15) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
F0 = v6;
FuzzerInjectionPoint(9);
for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = {};
FuzzerInjectionPoint(12);
function f15() {
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
[];
FuzzerInjectionPoint(15);
class C17 {

}