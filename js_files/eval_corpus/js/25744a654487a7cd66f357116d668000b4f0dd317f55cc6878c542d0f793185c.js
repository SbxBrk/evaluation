
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        class C2 {

        }
FuzzerInjectionPoint(5);
        const t4 = C2.__proto__;
FuzzerInjectionPoint(6);
        t4.e = 9;
FuzzerInjectionPoint(7);
        return C2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C5 extends f1 {

    }
FuzzerInjectionPoint(11);
    const v6 = new C5();
FuzzerInjectionPoint(12);
    return v6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C7 extends f0 {

}
FuzzerInjectionPoint(16);
new C7();
FuzzerInjectionPoint(17);
class C9 {

    static 0;

}
FuzzerInjectionPoint(20);
const v10 = new C9();
FuzzerInjectionPoint(21);
for (const v12 in v10.constructor) {
FuzzerInjectionPoint(22);
}