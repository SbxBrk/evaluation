
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
const v2 = new C1();
FuzzerInjectionPoint(6);
function F3() {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v5 = new F3();
FuzzerInjectionPoint(10);
class C6 {

    o(a8) {
FuzzerInjectionPoint(12);
        let v9 = 0;
FuzzerInjectionPoint(13);
        while (v9 < 30271) {
FuzzerInjectionPoint(14);
            v5 || v2;
FuzzerInjectionPoint(15);
            v9++;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
const v14 = new C6();
FuzzerInjectionPoint(20);
v14.o();