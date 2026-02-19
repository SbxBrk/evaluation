
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    this.console.trace();
FuzzerInjectionPoint(3);
    return {};
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = [3,-128,-329231956,14,-6428,-36250];
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C9 extends f8 {

    2588481671;

}
FuzzerInjectionPoint(12);
const v10 = new C9();
FuzzerInjectionPoint(13);
v10.findLastIndex(f0);